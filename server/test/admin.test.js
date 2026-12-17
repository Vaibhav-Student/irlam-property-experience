const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const mongoose = require('mongoose');
const { randomBytes } = require('node:crypto');
const { mkdtempSync, rmSync, readFileSync } = require('node:fs');
const path = require('node:path');
const { tmpdir } = require('node:os');
process.env.NODE_ENV = 'test';
const tempUploads = mkdtempSync(path.join(tmpdir(), 'irlam-admin-test-'));
process.env.TEST_UPLOAD_DIR = tempUploads;
const routes = require('../src/modules/admin/adminRoutes');
const { errorHandler } = require('../src/middleware/errorMiddleware');
const sign = require('../src/utils/generateToken');
const User = mongoose.model('User');
const Property = mongoose.model('Property');
const Valuation = mongoose.model('Valuation');
const Content = mongoose.model('Content');
const id = () => new mongoose.Types.ObjectId().toString();

test('admin HTTP contract without connecting to a database', async t => {
  t.after(() => rmSync(tempUploads,{recursive:true,force:true}));
  process.env.JWT_SECRET = randomBytes(48).toString('hex');
  const users = ['admin', 'customer', 'tenant', 'landlord'].map(role => new User({
    role, name: role, email: role + '@example.test', isVerified: true, password: 'private',
    otpCode: 'private', resetPasswordToken: 'private',
  }));
  const [admin] = users;
  const token = sign(admin._id);
  const app = express();
  app.use(express.json());
  app.use('/api/auth', require('../src/modules/auth/authRoutes'));
  app.use('/api/admin', routes);
  app.use('/api/properties', require('../src/modules/properties/propertyRoutes'));
  app.use('/api/content', require('../src/modules/content/contentRoutes'));
  app.use('/api/users', require('../src/modules/users/userRoutes'));
  app.use('/api/viewings', require('../src/modules/bookings/viewingRoutes'));
  app.use('/api/enquiries', require('../src/modules/bookings/enquiryRoutes'));
  app.use('/api/valuations', require('../src/modules/bookings/valuationRoutes'));
  app.use(errorHandler);
  const server = app.listen(0, '127.0.0.1');
  await require('node:events').once(server, 'listening');
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port + '/api/';
  async function request(path, status, method = 'GET', body, bearer = token) {
    const res = await fetch(base + path, { method, headers: {
      Authorization: bearer ? 'Bearer ' + bearer : '', 'Content-Type': 'application/json',
    }, body: method === 'GET' || !body ? undefined : JSON.stringify(body) });
    const json = await res.json();
    assert.equal(res.status, status, method + ' ' + path + ' ' + json.message);
    assert.equal(json.success, status < 400);
    assert.ok(!json.stack);
    return json;
  }

  // Replace the driver boundary only. Express, JWT, Mongoose casting, validation
  // and document middleware still run. No application URI or credentials are read.
  const models = Object.values(mongoose.models);
  const tables = new Map(models.map(model => [model, new Map()]));
  function matches(record, filter) {
    return Object.entries(filter).every(([key, value]) => {
      if (key === '$and') return value.every(v => matches(record,v));
      if (value instanceof RegExp) {
        const field = key.split('.').reduce((row,k)=>row?.[k],record);
        return field != null && value.test(String(field));
      }
      if (key === '$or') return value.some(v => matches(record,v));
      if (value?.$gte !== undefined || value?.$lte !== undefined) {
        return record[key] >= (value.$gte ?? -Infinity) && record[key] <= (value.$lte ?? Infinity);
      }
      if (value?.$ne !== undefined && String(record[key]) === String(value.$ne)) return false;
      if (key.includes('.')) return key.split('.').reduce((row,k)=>row?.[k],record) === value;
      if (value?.$in) return value.$in.some(v => String(v) === String(record[key]));
      if (value?.$nin) return !value.$nin.includes(record[key]);
      if (value?.$eq !== undefined) return record[key] === value.$eq;
      if (value?.$ne !== undefined) return true;
      return String(record[key]) === String(value);
    });
  }
  for (const model of models) {
    const table = tables.get(model);
    const find = query => [...table.values()].filter(row => matches(row,query));
    const collection = model.collection;
    t.mock.method(collection, 'findOne', async query => find(query)[0] || null);
    t.mock.method(collection, 'countDocuments', async query => find(query).length);
    t.mock.method(collection, 'find', (query, options) => ({
      toArray: async () => find(query).slice(options.skip || 0, (options.skip || 0) + (options.limit || 100)),
    }));
    t.mock.method(collection, 'aggregate', () => ({ toArray: async () => [] }));
    t.mock.method(collection, 'insertOne', async row => {
      table.set(String(row._id), row);
      return { acknowledged: true, insertedId: row._id };
    });
    function update(query, changes, options) {
      const row = find(query)[0] || (options?.upsert ? { ...query, ...changes.$setOnInsert } : null);
      if (!row) return null;
      Object.assign(row, changes.$set);
      for (const [key,value] of Object.entries(changes.$addToSet || {})) {
        if (!row[key].some(v=>String(v)===String(value))) row[key].push(value);
      }
      for (const [key,value] of Object.entries(changes.$pull || {})) row[key]=row[key].filter(v=>String(v)!==String(value));
      for (const [key,n] of Object.entries(changes.$inc || {})) row[key] = (row[key] || 0) + n;
      for (const key of Object.keys(changes.$unset || {})) delete row[key];
      table.set(String(row._id), row);
      return row;
    }
    t.mock.method(collection, 'findOneAndUpdate', async (...args) => update(...args));
    t.mock.method(collection, 'updateOne', async (...args) => ({ matchedCount: Number(!!update(...args)) }));
    t.mock.method(collection, 'updateMany', async () => ({ acknowledged: true }));
    t.mock.method(collection, 'findOneAndDelete', async query => {
      const row = find(query)[0];
      if (row) table.delete(String(row._id));
      return row || null;
    });
  }
  for (const user of users) tables.get(User).set(user.id, user.toObject());
  await t.test('every registered endpoint requires an active admin', async () => {
    for (const { route } of routes.stack.filter(layer => layer.route)) {
      const path = 'admin' + route.path.replace(':id',id());
      const method = Object.keys(route.methods)[0].toUpperCase();
      await request(path,401,method,{},'');
      await request(path,403,method,{},sign(users[1]._id));
    }
    for (const user of users.slice(2)) await request('admin/stats',403,'GET',null,sign(user._id));
    await request('admin/stats',401,'GET',null,'invalid');
    tables.get(User).get(admin.id).isActive = false;
    await request('admin/stats',401);
    tables.get(User).get(admin.id).isActive = true;
  });
  await t.test('pagination, private fields and admin self protection', async () => {
    const page = await request('admin/users?page=2&limit=2',200);
    assert.equal(page.count,2);
    assert.equal(page.pagination.total,4);
    assert.ok(!JSON.stringify(page).includes('private'));
    await request('admin/users?page=0',400);
    await request('admin/users/invalid',400);
    await request('admin/users/' + admin.id,400,'PUT',{ role:'tenant' });
    await request('admin/users/' + admin.id,400,'DELETE');
    await request('admin/users/' + users[1].id,400,'PUT',{ role:'invalid' });
    await request('admin/users/' + users[1].id,200,'PUT',{ isActive:false });
    await request('admin/users/' + users[1].id,200);
  });
  await t.test('account creation, password login, role guard and removal', async () => {
    const login = { email: 'newuser@example.test', password: randomBytes(20).toString('hex') };
    const { data } = await request('admin/users',201,'POST',{ name:'Account', role:'tenant', ...login });
    assert.ok(!data.password);
    assert.match(tables.get(User).get(data._id).password, /^[0-9a-f]+:[0-9a-f]+$/);
    const customer = await request('auth/login',200,'POST',login,'');
    await request('admin/users',403,'GET',null,customer.token);
    await request('admin/users/' + data._id,200,'PUT',{role:'admin'});
    await request('admin/users',401,'GET',null,customer.token);
    const elevated = await request('auth/login',200,'POST',login,'');
    await request('admin/users',200,'GET',null,elevated.token);
    await request('admin/users/' + data._id,200,'DELETE');
    await request('admin/users',401,'GET',null,elevated.token);
    await request('admin/users',400,'POST',{ ...login,name:'Invalid', password:'short' });
  });
  await t.test('all content types, publish and unpublish', async () => {
    for (const contentType of Content.schema.path('contentType').enumValues) {
      const path = 'content/' + contentType;
      const { data } = await request('admin/content',201,'POST',{ contentType,title:contentType,body:'Article',isPublished:false });
      await request('admin/content',409,'POST',{contentType,title:contentType});
      const url = 'admin/content/' + data._id;
      assert.equal((await request(path,200)).count,0);
      await request(url,200,'PUT',{isPublished:true});
      assert.equal((await request(path,200)).count,1);
      await request(url,200);
      await request(url,200,'DELETE');
      await request(url,404);
    }
    await request('admin/content',400,'POST',{title:'Missing content type'});
    await request('admin/content',400,'POST',{ $set: { title:'Invalid' } });
  });
  await t.test('local guide listings follow area or city, status, filters and address edits', async () => {
    const ids=[];
    async function add(area,city,status='Available',listingType='residential-sale') {
      const {data}=await request('admin/properties',201,'POST',{
        title:'Home '+ids.length,listingType,propertyType:'Apartment',price:500,description:'Irlam',
        address:{street:'Irlam Road',area,city,postcode:'M44'},status
      });
      ids.push(data._id);
      return data._id;
    }
    const byArea=await add('IRLAM','Manchester');
    const byCity=await add('Central','Irlam','Available','residential-rent');
    await add('Irlam of the Heights','Salford');
    await add('Cadishead','Manchester');
    for (const status of ['Draft','Sold','Rented']) await add('Irlam','Manchester',status);
    const list='properties?area=%20irlam%20&exactArea=1';
    const result=await request(list,200);
    assert.deepEqual(result.data.map(p=>p._id).sort(),[byArea,byCity].sort());
    assert.equal(result.pagination.total,2);
    assert.equal((await request(list+'&mode=Rent&keyword=Central',200)).data[0]._id,byCity);
    assert.equal((await request(list+'&mode=Buy',200)).data[0]._id,byArea);
    await request('admin/properties/'+byArea,200,'PUT',{address:{area:'Rixton',city:'Warrington'}});
    assert.equal((await request(list,200)).count,1);
    assert.equal((await request('properties?area=Rixton&exactArea=1',200)).data[0]._id,byArea);
    for(const property of ids) await request('admin/properties/'+property,200,'DELETE');
  });
  await t.test('property creation, draft visibility, edits, image removal and deletion', async () => {
    const listing = { title:'Test listing', areaSqFt:1300,featured:true, address:{area:'Bodakdev',city:'Ahmedabad',postcode:'380054'}, listingType:'residential-sale', propertyType:'Apartment',
      description:'Description', price:250000, location:{type:'Point',coordinates:[-2,53]}, status:'Draft',images:['one','two'] };
    await request('admin/properties',400,'POST',{ ...listing,price:-1 });
    const { data } = await request('admin/properties',201,'POST',listing);
    const url = 'admin/properties/' + data._id;
    await request(url,200);
    await request('properties/' + data._id,404);
    const saved = await request(url,200,'PUT',{ imagesToRemove:'one', status:'Available' });
    assert.deepEqual(saved.data.images,['two']);
    const search = async query => (await request('properties?' + query,200)).data.some(row=>row._id === data._id);
    assert.ok(await search('mode=Buy&listingType=commercial-sale&keyword=bodakdev%2C+AHMEDABAD+apartment'));
    assert.ok(await search('keyword=380054'));
    assert.ok(!await search('keyword=Bodakdev+Mumbai'));
    assert.ok(!await search('mode=Rent&listingType=residential-sale'));
    await request('properties?minPrice=500&maxPrice=100',400);
    assert.deepEqual(saved.data.location.coordinates,listing.location.coordinates);
    await request(url,400,'PUT',{location:{coordinates:[72,100]}});
    await request(url,200,'PUT',{location:'null'});
    const addressOnly = await request('properties/'+data._id,200);
    assert.equal(addressOnly.data.location?.coordinates,undefined);
    const pin = {type:'Point',coordinates:[72.54,23.03]};
    await request(url,200,'PUT',{location:JSON.stringify(pin)});
    assert.deepEqual((await request('properties/'+data._id,200)).data.location.coordinates,pin.coordinates);
    await request('properties?lat=95&lng=72',400);
    assert.ok(await search('minSqFt=1200&maxSqFt=1500&featured=true&area=Bodakdev&postcode=380'));
    assert.ok(!await search('maxSqFt=900'));
    for (const invalid of ['minSqFt=1200&maxSqFt=900','beds=-1','baths=1.5','minPrice=NaN','radiusKm=5','lat=23&lng=72&radiusKm=0']) {
      await request('properties?'+invalid,400);
    }
    await request('properties/' + data._id,200);
    const contact = { name:'Guest', phone:'123', email:'guest@example.test' };
    const viewing = { guestDetails:contact, property:data._id, preferredDate:'2030-03-01',preferredTimeSlot:'10:00' };
    const appointment = await request('admin/viewings',201,'POST',viewing);
    assert.equal(appointment.data.customer,undefined);
    await request('admin/viewings',409,'POST',viewing);
    await request(url,409,'DELETE');
    await request('admin/viewings/' + appointment.data._id,200,'DELETE');
    const enquiry = await request('admin/enquiries',201,'POST',{...contact,message:'Question'});
    assert.equal(enquiry.data.customer,undefined);
    await request('admin/enquiries/' + enquiry.data._id,200,'DELETE');
    const valuation = await request('admin/valuations',201,'POST',{...contact,postcode:'ABC',address:'Road',valuationType:'Sale'});
    assert.equal(valuation.data.customer,undefined);
    await request('admin/valuations/' + valuation.data._id,200,'DELETE');
    const sold = await request(url,200,'PUT',{status:'Sold'});
    assert.ok(sold.data.completedAt);
    const reopened = await request(url,200,'PUT',{status:'Available'});
    assert.equal(reopened.data.completedAt,undefined);
    await request(url,200,'DELETE');
    assert.equal(tables.get(Property).size,0);
  });
  await t.test('request statuses, details, ranges and deletion', async () => {
    for (const [name,status] of [['Viewing','Confirmed'],['Valuation','Scheduled'],['Enquiry','Closed']]) {
      const model = mongoose.model(name);
      const ref = id();
      const property = id();
      if (name === 'Viewing') tables.get(Property).set(property,{_id:property,status:'Available'});
      const row = new model({ _id:ref, property, ownerName:'Test', email:'user@example.test',phone:'123',
        address:'Street',postcode:'12345',valuationType:'Sale', preferredDate:new Date('2035-02-01'),preferredTimeSlot:'10:00' });
      tables.get(model).set(ref,row.toObject());
      const list = 'admin/' + (name === 'Enquiry' ? 'enquiries' : name.toLowerCase() + 's');
      const url = list + '/' + ref;
      await request(list,200);
      await request(url,200);
      await request(url,400,'PUT',{status:'Invalid'});
      if (name === 'Viewing') {
        await request(url,400,'PUT',{preferredDate:'2001-01-01', preferredTimeSlot:'10:00'});
        await request(url,400,'PUT',{preferredTimeSlot:'25:90'});
      }
      if (model === Valuation) await request(url,400,'PUT',{estimatedValueMin:90,estimatedValueMax:12});
      assert.equal((await request(url,200,'PUT',{status})).data.status,status);
      await request(url,200,'DELETE');
      await request(url,404);
      if (name === 'Viewing') tables.get(Property).delete(property);
    }
  });
  await t.test('multipart cover upload, extension rejection and floor plan persistence', async () => {
    const { uploadDir } = require('../src/middleware/uploadMiddleware');
    assert.equal(uploadDir,tempUploads);
    async function post(endpoint,fields,key,blob,filename,status) {
      const form = new FormData();
      for (const [k,v] of Object.entries(fields)) form.append(k,v);
      form.append(key,blob,filename);
      const result = await fetch(base + 'admin/' + endpoint,{
        method:'POST',headers:{ Authorization:'Bearer ' + token },body:form,
      });
      const json = await result.json();
      assert.equal(result.status,status,json.message);
      return json.data;
    }
    const image = new Blob([Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64')],{type:'image/png'});
    const content = { title:'Cover upload',contentType:'blog' };
    await post('content',content,'coverImage',image,'cover.txt',400);
    const article = await post('content',content,'coverImage',image,'cover.png',201);
    assert.match(article.coverImage,/^\/uploads\/.*\.png$/);
    assert.deepEqual(readFileSync(path.join(uploadDir,path.basename(article.coverImage))),Buffer.from(await image.arrayBuffer()));
    const pdf = new Blob(['%PDF-1.4\n%%EOF'],{type:'application/pdf'});
    await post('content',content,'coverImage',pdf,'cover.pdf',400);
    const property = await post('properties',{
      title:'Plan',listingType:'commercial-rent', propertyType:'Office', price:'600',description:'Floor plan',
      location:JSON.stringify({type:'Point',coordinates:[-2,53]}),
    },'floorPlan',pdf,'plan.pdf',201);
    assert.match(property.floorPlan,/\.pdf$/);
    assert.equal(readFileSync(path.join(uploadDir,path.basename(property.floorPlan)),'utf8'),await pdf.text());
  });

  await t.test('customer profile, preferences and account boundaries', async () => {
    const owner = sign(users[2]._id);
    await request('users/profile',401,'PUT',{name:'Guest'},'');
    await request('users/profile',400,'PUT',{preferences:{invalid:true}},owner);
    const result = await request('users/profile',200,'PUT',{
      name:'Updated',role:'admin',isVerified:false,preferences:{listings:true},
    },owner);
    assert.equal(result.user.role,'tenant');
    assert.equal(result.user.name,'Updated');
    assert.equal(result.user.preferences.listings,true);
    await request('admin/users',403,'GET',null,owner);
  });

  const guest = {name:'Guest',email:'visitor@example.test',phone:'1234567890'};
  const valuationForm = {ownerName:guest.name,email:guest.email,phone:guest.phone,
    address:'Test Street',postcode:'380054',valuationType:'Letting',preferredDate:'2035-02-01',
    bedrooms:3,propertyType:'Apartment',notes:'Contact: Email'};
  await t.test('expired sessions cannot silently submit guest valuations', async () => {
    await request('valuations',401,'POST',valuationForm,'expired');
  });
  await t.test('guest valuations, validation, admin review and customer access', async () => {
    await request('valuations',400,'POST',{...valuationForm,preferredDate:'2001-01-01'},'');
    await request('valuations',400,'POST',{...valuationForm,address:'   '},'');
    await request('valuations',400,'POST',{...valuationForm,valuationType:'Other'},'');
    const {data:receipt}=await request('valuations',201,'POST',valuationForm,'');
    assert.ok(receipt._id);
    assert.equal(receipt.status,'New');
    assert.equal(receipt.customer,undefined);
    const url='admin/valuations/'+receipt._id;
    const {data:stored}=await request(url,200);
    assert.equal(stored.notes,valuationForm.notes);
    assert.equal(stored.valuationType,'Letting');
    await request('valuations/my',401,'GET',null,'');
    await request(url,200,'DELETE');
  });
  await t.test('guest booking requires a real contact form and accepts video requests', async () => {
    const {data:home}=await request('admin/properties',201,'POST',{
      title:'Viewing test',listingType:'residential-rent',propertyType:'Studio',price:800,description:'Listing',
      location:{type:'Point',coordinates:[-2,53]},status:'Available',
    });
    const form={property:home._id,preferredDate:'2035-02-01',preferredTimeSlot:'12:30',
      guestDetails:guest,viewingType:'Video Call',notes:'Test booking'};
    await request('viewings',400,'POST',{...form,guestDetails:{email:guest.email}},'');
    await request('viewings',401,'POST',form,'expired');
    const {data:receipt}=await request('viewings',201,'POST',form,'');
    assert.equal(receipt.status,'Pending');
    assert.equal(receipt.property.title,home.title);
    assert.equal(receipt.viewingType,'Video Call');
    assert.equal(receipt.customer,undefined);
    const url='admin/viewings/'+receipt._id;
    assert.equal((await request(url,200)).data.guestDetails.email,guest.email);
    await request('viewings/my',401,'GET',null,'');
    await request(url,200,'DELETE');
    await request('admin/properties/'+home._id,200,'DELETE');
  });
  await t.test('saved listings, appointment ownership, history and customer replies', async () => {
    const owner=sign(users[2]._id), other=sign(users[3]._id);
    const {data:home}=await request('admin/properties',201,'POST',{
      title:'Booking',listingType:'residential-rent',propertyType:'Studio',price:800,description:'Listing',
      location:{type:'Point',coordinates:[-2,53]},status:'Available',
    });
    const saved='users/saved/'+home._id;
    await request(saved,200,'PUT',{},owner);
    assert.equal((await request(saved,200,'PUT',{},owner)).savedCount,1);
    assert.equal((await request('users/saved',200,'GET',null,owner)).count,1);
    assert.equal((await request('users/saved',200,'GET',null,other)).count,0);
    await request(saved,200,'DELETE',{},owner);
    assert.equal((await request(saved,200,'DELETE',{},owner)).savedCount,0);
    const details={property:home._id,preferredDate:'2035-02-01',preferredTimeSlot:'11:00'};
    const slots = async date => (await request('viewings/availability?property='+home._id+'&date='+date,200,'GET',null,'')).data.slots;
    assert.ok((await slots(details.preferredDate)).includes('11:00'));
    assert.deepEqual(await slots('2035-02-04'),[]);
    const legacy = id();
    const records = tables.get(mongoose.model('Viewing'));
    records.set(legacy, { _id:legacy, property:home._id,status:'Pending',
      preferredDate:new Date('2035-02-01T13:00:00Z'),preferredTimeSlot:'13:00 - 13:45' });
    const open = await slots(details.preferredDate);
    assert.ok(open.includes('12:30') && open.includes('14:00'));
    assert.ok(!open.includes('13:00') && !open.includes('13:30'));
    await request('viewings',409,'POST',{...details,preferredTimeSlot:'13:30'},owner);
    records.delete(legacy);
    await request('viewings',400,'POST',{...details,preferredTimeSlot:'11:15'},owner);
    await request('viewings',400,'POST',{...details,preferredTimeSlot:'19:00'},owner);
    const {data:booking}=await request('viewings',201,'POST',details,owner);
    const path='viewings/'+booking._id;
    await request('viewings',409,'POST',details,owner);
    await request('viewings',409,'POST',details,other);
    await request('viewings',409,'POST',{...details,guestDetails:guest},'');
    assert.ok(!(await slots(details.preferredDate)).includes('11:00'));
    assert.equal((await request('viewings/my',200,'GET',null,other)).count,0);
    await request(path+'/cancel',404,'PUT',{},other);
    await request(path+'/reschedule',404,'PUT',details,other);
    await request(path+'/reschedule',400,'PUT',{...details,preferredDate:'2001-01-01'},owner);
    const updated=await request(path+'/reschedule',200,'PUT',{...details,preferredDate:'2035-02-03'},owner);
    assert.equal(updated.data.status,'Rescheduled');
    assert.ok((await slots(details.preferredDate)).includes('11:00'));
    const second = await request('viewings',201,'POST',details,other);
    await request(path+'/reschedule',409,'PUT',details,owner);
    await request('admin/'+path,409,'PUT',{preferredDate:details.preferredDate});
    await request('admin/'+path,200,'PUT',{status:'Confirmed'});
    const confirmed = (await request('viewings/my',200,'GET',null,owner)).data.find(item=>item._id===booking._id);
    assert.equal(confirmed.status,'Confirmed');
    assert.equal(confirmed.preferredDate.slice(0,10),'2035-02-03');
    assert.ok(!(await slots('2035-02-03')).includes('11:00'));
    await request('admin/viewings/'+second.data._id,200,'PUT',{status:'Completed'});
    assert.ok((await slots(details.preferredDate)).includes('11:00'));
    await request(path+'/cancel',200,'PUT',{},owner);
    assert.ok((await slots('2035-02-03')).includes('11:00'));
    assert.equal(records.get(booking._id).slotKey,undefined);
    assert.equal(records.get(second.data._id).slotKey,undefined);
    await request('admin/viewings/'+second.data._id,200,'PUT',{status:'Pending'});
    assert.ok(!(await slots(details.preferredDate)).includes('11:00'));
    await request('admin/viewings/'+second.data._id,200,'PUT',{status:'Cancelled'});
    await request(path+'/reschedule',404,'PUT',details,owner);
    const {data:question}=await request('enquiries',201,'POST',{message:'Question'},owner);
    await request('admin/enquiries/'+question._id,200,'PUT',{adminReply:'Reply',status:'Replied'});
    assert.equal((await request('enquiries/my',200,'GET',null,owner)).data[0].adminReply,'Reply');
    assert.equal((await request('enquiries/my',200,'GET',null,other)).count,0);
    const valuationReceipt = await request('valuations',201,'POST',{valuationType:'Both',address:'Street',postcode:'ABC',phone:'123456789'},owner);
    const valuationId = valuationReceipt.data._id;
    assert.equal(valuationReceipt.data.status,'New');
    await request('admin/valuations/'+valuationId,200,'PUT',{status:'Scheduled',preferredDate:'2035-02-05'});
    const history = await request('valuations/my',200,'GET',null,owner);
    assert.equal(history.count,1);
    assert.equal(history.data[0]._id,valuationId);
    assert.equal(history.data[0].status,'Scheduled');
    assert.equal(history.data[0].preferredDate.slice(0,10),'2035-02-05');
    assert.equal((await request('valuations/my',200,'GET',null,other)).count,0);
    await request('users/dashboard',200,'GET',null,owner);
  });
  const customer = new User({role:'customer',name:'Workflow',email:'workflow@example.test',isVerified:true});
  tables.get(User).set(customer.id,customer.toObject());
  const session = sign(customer._id);
  const dashboard = async () => (await request('users/dashboard',200,'GET',null,session)).data;

  await t.test('customer question reaches staff and only a real reply closes the active workflow', async () => {
    const {data:question} = await request('enquiries',201,'POST',{message:'When can I visit?',enquiryType:'Buyer'},session);
    const url = 'admin/enquiries/'+question._id;
    assert.equal((await request(url,200)).data.customer.email,customer.email);
    assert.equal((await dashboard()).activeEnquiriesCount,1);
    await request(url,403,'PUT',{status:'Closed'},session);
    await request(url,400,'PUT',{status:'Replied',adminReply:'  '});
    await request(url,200,'PUT',{status:'In Progress'});
    assert.equal((await dashboard()).activeEnquiries[0].status,'In Progress');
    await request(url,200,'PUT',{status:'Replied',adminReply:'Please select an open slot.'});
    assert.equal((await dashboard()).activeEnquiriesCount,0);
    const mine = await request('enquiries/my',200,'GET',null,session);
    assert.equal(mine.data[0].adminReply,'Please select an open slot.');
    assert.equal((await request('enquiries/my',200,'GET',null,sign(users[3]._id))).data.some(r=>r._id===question._id),false);
  });
  await t.test('expired credentials cannot disconnect an enquiry from its account', async () => {
    await request('enquiries',401,'POST',{...guest,message:'Test question'},'expired');
  });
  await t.test('admin valuation edits preserve blank estimates and publish actual values', async () => {
    const {data:estimate}=await request('valuations',201,'POST',{...valuationForm,email:customer.email},session);
    const url='admin/valuations/'+estimate._id;
    assert.equal((await request(url,200)).data.customer.email,customer.email);
    await request(url,200,'PUT',{status:'Scheduled',estimatedValueMin:null,estimatedValueMax:null,estimatedMonthlyRent:null,bedrooms:null});
    const pending=(await request('valuations/my',200,'GET',null,session)).data[0];
    assert.equal(pending.estimatedValueMin,null);
    assert.equal(pending.estimatedValueMax,null);
    assert.equal(pending.bedrooms,null);
    await request(url,200,'PUT',{status:'Completed',estimatedMonthlyRent:'25000',assignedAgent:'Test agent'});
    const result=(await dashboard()).recentValuations[0];
    assert.equal(result._id,estimate._id);
    assert.equal(result.estimatedMonthlyRent,25000);
    assert.equal(result.status,'Completed');
    await request(url,403,'PUT',{estimatedMonthlyRent:1},session);
  });

  await t.test('customer and admin dashboards agree on rescheduling, confirmation and cancellation', async () => {
    const {data:property}=await request('admin/properties',201,'POST',{
      title:'Appointment', listingType:'residential-sale', propertyType:'Apartment',
      price:300000,description:'Integration test',status:'Available',
    });
    const {data:booking}=await request('viewings',201,'POST',{
      property:property._id,preferredDate:'2035-02-01',preferredTimeSlot:'10:30',
    },session);
    const path='viewings/'+booking._id;
    assert.equal((await dashboard()).upcomingViewingsCount,1);
    assert.equal((await request('admin/'+path,200)).data.customer.email,customer.email);
    await request(path+'/reschedule',200,'PUT',{preferredDate:'2035-02-02',preferredTimeSlot:'14:00'},session);
    const revised=(await request('admin/'+path,200)).data;
    assert.equal(revised.status,'Rescheduled');
    assert.equal(revised.preferredTimeSlot,'14:00');
    await request('admin/'+path,200,'PUT',{status:'Confirmed'});
    assert.equal((await dashboard()).upcomingViewings[0].status,'Confirmed');
    await request(path+'/cancel',200,'PUT',{},session);
    assert.equal((await request('admin/'+path,200)).data.status,'Cancelled');
    assert.equal((await dashboard()).upcomingViewingsCount,0);
    assert.equal((await request('viewings/my',200,'GET',null,session)).data[0].status,'Cancelled');
    await request('admin/'+path,200,'DELETE');
    await request('admin/properties/'+property._id,200,'DELETE');
  });
  tables.get(User).delete(customer.id);
  await t.test('settings and reporting', async () => {
    await request('admin/settings',400,'PUT',{categories:['A','a']});
    await request('admin/settings',200,'PUT',{homeTitle:'Updated',aboutIntro:'Our agency',aboutMission:'Mission',aboutVision:'Vision'});
    const published = (await request('content/settings',200,'GET',null,'')).data;
    assert.equal(published.homeTitle,'Updated');
    assert.deepEqual([published.aboutIntro,published.aboutMission,published.aboutVision],['Our agency','Mission','Vision']);
    const { data } = await request('admin/stats?months=12',200);
    assert.equal(data.monthly.length,12);
    assert.equal(data.kpis.totalUsers,4);
  });
  await t.test('registration, verification, password change and reset', async authTest => {
    const original = globalThis.fetch;
    const email = 'customer-flow@example.test';
    const password = randomBytes(16).toString('hex');
    const changed = randomBytes(16).toString('hex');
    process.env.OTP_DELIVERY_URL = 'https://delivery.example.test';
    process.env.OTP_DELIVERY_SECRET = randomBytes(24).toString('hex');
    let otp;
    authTest.mock.method(globalThis,'fetch',async (url,options) => {
      if (url === process.env.OTP_DELIVERY_URL) {
        otp = JSON.parse(options.body).otp;
        return { ok:true };
      }
      return original(url,options);
    });
    const body = { name:'Customer',email,password,role:'admin' };
    await request('auth/register',201,'POST',body,'');
    await request('auth/register',400,'POST',body,'');
    await request('auth/login',403,'POST',{email,password},'');
    await request('auth/verify-otp',400,'POST',{email,otp:'invalid'},'');
    const verified = await request('auth/verify-otp',200,'POST',{email,otp},'');
    assert.equal(verified.user.role,'customer');
    assert.equal(verified.user.isVerified,true);
    await request('auth/verify-otp',400,'POST',{email,otp},'');
    await request('users/change-password',200,'PUT',{currentPassword:password,newPassword:changed},verified.token);
    await request('auth/me',401,'GET',null,verified.token);
    await request('auth/login',200,'POST',{email,password:changed},'');
    await request('auth/forgot-password',200,'POST',{email},'');
    const reset = await request('auth/verify-otp',200,'POST',{email,otp,purpose:'reset'},'');
    const payload = {email,resetToken:reset.resetToken,newPassword:password};
    await request('auth/reset-password',200,'POST',payload,'');
    await request('auth/reset-password',400,'POST',payload,'');
    await request('auth/login',200,'POST',{email,password},'');
  });
});

test('verification delivery success, expiry, hashing and delivery failure', async t => {
  const { generateAndSaveOtp,verifyOtp } = require('../src/modules/auth/otpService');
  const user = { email:'otp@example.test', save:async () => {} };
  process.env.OTP_DELIVERY_URL = 'https://delivery.example.test';
  process.env.OTP_DELIVERY_SECRET = randomBytes(24).toString('hex');
  const send = t.mock.method(globalThis,'fetch',async () => ({ok:true}));
  await generateAndSaveOtp(user);
  const [url,options] = send.mock.calls[0].arguments;
  const payload = JSON.parse(options.body);
  assert.equal(url,process.env.OTP_DELIVERY_URL);
  assert.equal(options.headers.Authorization,'Bearer ' + process.env.OTP_DELIVERY_SECRET);
  assert.equal(payload.email,user.email);
  assert.equal(payload.expiresInSeconds,600);
  assert.match(payload.otp,/^\d{6}$/);
  assert.notEqual(user.otpCode,payload.otp);
  assert.ok(verifyOtp(user,payload.otp));
  user.otpExpires = new Date(0);
  assert.equal(verifyOtp(user,payload.otp),false);
  send.mock.mockImplementation(async () => ({ok:false}));
  await assert.rejects(generateAndSaveOtp(user),{status:503});
});

test('property sorting uses the requested field and a stable pagination tie-breaker', async t => {
  const { getProperties } = require('../src/modules/properties/propertyController');
  t.mock.method(Property,'countDocuments',async () => 0);
  let order;
  t.mock.method(Property.collection,'find',(_,options) => {
    order = options.sort;
    return {toArray:async () => []};
  });
  for (const [sort,expected] of Object.entries({
    featured:{featured:-1,createdAt:-1}, newest:{createdAt:-1}, oldest:{createdAt:1},
    'price-asc':{price:1}, 'price-desc':{price:-1}, 'beds-desc':{bedrooms:-1},views:{viewsCount:-1},
  })) {
    await new Promise((resolve,reject) => getProperties({query:{sort,page:'2'}},
      {status(){return this;},json:resolve},reject));
    assert.deepEqual(Object.entries(order),Object.entries({...expected,_id:-1}));
  }
});
