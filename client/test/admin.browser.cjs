const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const root = 'http://127.0.0.1:4198'; // All requests are intercepted. No service is contacted.
const id = '123456789abcdef123456789';
const user = { id, name:'Test admin', email:'admin@example.test', role:'admin', isActive:true };
const listing = { _id:id, title:'Test property', location:{type:'Point',coordinates:[72.54,23.03]}, price:500000, listingType:'residential-sale',
  description:'Example', propertyType:'Apartment', images:[], features:[], address:{ street:'Street',area:'Bodakdev',postcode:'380054' },
  status:'Available',createdAt:'2026-12-01T00:00:00.000Z' };
const writes = [];
const errors = [];
let failNext = false;
let empty = false;
let many = false;
async function run() {
 const browser = await chromium.launch({channel:'chrome',headless:true});
 try {
 const page = await browser.newPage();
 page.setDefaultTimeout(3500);
 page.on('pageerror',e=>errors.push(page.url()+' '+e.message));
 page.on('dialog',dialog=>dialog.accept());
 await page.addInitScript(()=>window.top===window && localStorage.setItem('irlam_token','test-session'));
 await page.route('**/*',async route=>{
   const req = route.request();
   const url = new URL(req.url());
   if (url.origin === root) {
     const asset = /^\/assets\/[\w.-]+$/.test(url.pathname);
     return route.fulfill({path:asset ? 'dist'+url.pathname : 'dist/index.html'});
   }
   if (!url.pathname.startsWith('/api/')) return route.abort();
   const path = url.pathname.replace(/^\/api\/(admin\/)?/,'');
   const [kind,ref] = path.split('/');
   const query = url.searchParams;
   if (failNext && kind === 'enquiries' && req.method() === 'GET') {
     failNext=false;
     return route.fulfill({status:503,json:{success:false,message:'Temporarily unavailable'},headers:{'Access-Control-Allow-Origin':'*'}});
   }
   const row = {...listing,role:query.get('role') || 'customer',contentType:query.get('contentType') || 'blog',
     preferredDate:'2026-12-21',preferredTimeSlot:'10:30',name:'Test customer',email:'test@example.test',isActive:true,
     status:({viewings:'Pending',enquiries:'Unread',valuations:'New'})[kind] || 'Available'};
   if (!['GET','OPTIONS'].includes(req.method())) writes.push(req.method()+' '+path);
   let data = ref ? row : [row];
   if (kind === 'settings') data={categories:['Test'],agencyName:'Office'};
   if (kind === 'stats') data={kpis:{totalProperties:1},listingsByType:{'residential-sale':1},monthly:[{label:'Dec',properties:1,registrations:1,viewings:1,valuations:1,enquiries:1}]};
   if (page.url().includes('faqs')) row.contentType='faq';
   if (kind === 'content' && ref && !url.pathname.includes('/admin/')) data=ref==='settings'?{}:[row];
   if (kind === 'enquiries' && empty) data = [];
   if (kind === 'enquiries' && many) data = Array.from({length:12},(_,i)=>({
     ...row,_id:i.toString().padStart(24,'0'),title:'Contact '+String(12-i).padStart(2,'0'),role:undefined,status:i===0?'Replied':'Unread'
   }));
   const pagination = Array.isArray(data) ? {pages:1,page:1,total:1} : undefined;
   return route.fulfill({json:{success:true,user,data,pagination},headers:{'Access-Control-Allow-Origin':'*'}});
 });
 async function visit(path,selector='.admin-main') {
   await page.goto(root+path,{waitUntil:'domcontentloaded'});
   await page.locator(selector).first().waitFor().catch(async e=>{console.error(path,errors, (await page.locator('body').innerText()).slice(-250));throw e;});
   await page.waitForFunction(()=>!document.body.innerText.includes('Loading'));
   if(errors.length) throw new Error(errors.join('\n'));
 }
 const paths = [...fs.readFileSync('src/app/AppRoutes.jsx','utf8').matchAll(/path="([^"]+)" element=\{<AdminRoute>/g)].map(m=>m[1].replace(':id',id));
 for(const path of paths) {
   try { await visit(path); } catch(e){ console.error(path,e.message,await page.locator('body').innerText().then(t=>t.slice(-130))); throw e; }
 }
 await visit('/agency-admin-dashboard');
 await page.getByRole('button',{name:'Collapse sidebar'}).click();
 await page.getByRole('button',{name:'Expand sidebar'}).click();
 await page.getByRole('button',{name:'Account menu'}).click();
 await page.getByText('Account settings',{exact:true}).waitFor();
 await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'Dark mode'}).click();
 await visit('/all-properties');
 await page.locator('.allprop-icon-btn--danger').click();
 await page.getByRole('dialog').waitFor();
 await page.keyboard.press('Escape');
 await page.getByRole('dialog').waitFor({state:'hidden'});
 for (const width of [390,768,1440]) {
   await page.setViewportSize({width,height:900});
   for (const path of paths) {
     await visit(path);
     assert.equal(await page.locator('.agency-top').getAttribute('data-theme'),'dark');
     const overflow = await page.locator('.admin-main').evaluate(el=>el.scrollWidth-el.clientWidth);
     assert.ok(overflow<=1, path+' overflows at '+width+'px by '+overflow+'px');
     assert.equal(await page.locator('.agency-top').evaluate(el=>getComputedStyle(el).display),'flex');
     if(process.env.ADMIN_SHOTS && ['/agency-admin-dashboard','/all-properties','/edit-property/'+id,'/all-enquiries'].includes(path))
       await page.screenshot({path:process.env.ADMIN_SHOTS+'/'+width+path.split('/')[1]+'.png'});
   }
 }
 await page.getByRole('button',{name:'Dark mode'}).click();
 console.log('Rendered',paths.length,'guarded paths');
 for (const path of ['/admin-customer-profile','/admin-viewing-details','/admin-enquiry-details','/valuation-processing-screen','/edit-blog-article']) {
   await visit(path+'?id='+id,'form');
   const count = writes.length;
   await page.getByRole('button',{name:'Save changes'}).click();
   await page.getByText('Saved successfully.').waitFor();
   assert.equal(writes.length,count+1);
 }
 for (const path of ['/admin-viewing-requests','/all-enquiries','/valuation-requests-list']) {
   await visit(path+'?id=new','form');
   await page.locator('[name=email]').fill('guest@example.test');
   const fields = {name:'Guest contact',ownerName:'Guest contact',address:'Test address',postcode:'ABC',phone:'12345678',
     message:'Enquiry', preferredDate:'2030-05-06',preferredTimeSlot:'10:30'};
   for (const [field,val] of Object.entries(fields)) {
     const input = page.locator('[name='+field+']');
     if(await input.count()) await input.fill(val);
   }
   if (path.includes('viewing')) await page.locator('[name=property]').selectOption(id);
   await page.getByRole('button',{name:'Save changes'}).click();
   await page.getByText('Saved successfully.').waitFor();
 }
 failNext = true;
 await visit('/all-enquiries');
 await page.getByRole('button',{name:'Retry'}).click();
 await page.getByText('View / edit').waitFor();
 empty = true;
 await visit('/all-enquiries');
 await page.getByText('No matching records.').waitFor();
 empty=false;
 many=true;
 await visit('/all-enquiries');
 await page.getByRole('button',{name:'Next'}).click();
 assert.equal(await page.locator('tbody tr').count(),2);
 await page.getByLabel('Sort').selectOption('Name');
 assert.equal(await page.locator('tbody td').first().innerText(),'Contact 01');
 await page.getByLabel('Status').selectOption('Replied');
 assert.equal(await page.locator('tbody tr').count(),1);
 await page.getByPlaceholder('Search records').fill('unknown query');
 await page.getByText('No matching records.').waitFor();
 many=false;
 console.log('Request creation, retry, empty, pagination, sorting, filtering and search passed');
 await visit('/add-new-property','#save-draft-btn');
 const before = writes.length;
 await page.locator('#prop-map-query').fill('23.03, 72.54');
 await page.locator('iframe[src*="23.03%2C%2072.54"]').waitFor();
 await page.locator('#save-draft-btn').click();
 assert.equal(writes.length,before);
 for (const [field,value] of Object.entries({title:'Draft home',desc:'Test listing',price:'200000',address:'Test street',postcode:'380054'})) {
   await page.locator('#prop-'+field).fill(value);
 }
 await page.locator('#save-draft-btn').click();
 await page.waitForURL('**/all-properties?created=1');
 assert.ok(writes.includes('POST properties'));
 await visit('/tenant-management?id=new','form');
 await page.locator('[name=name]').fill('Tenant');
 await page.locator('[name=email]').fill('tenant@example.test');
 await page.locator('[name=password]').fill('local-test-only');
 await page.getByRole('button',{name:'Save changes'}).click();
 await page.getByText('Saved successfully.').waitFor();
 assert.ok(writes.includes('POST users'));
 await visit('/edit-property/'+id,'#publish-property-btn');
 assert.equal(await page.locator('#edit-map-query').inputValue(),'23.03, 72.54');
 await page.locator('#edit-map-query').fill('23.05, 72.56');
 await page.locator('iframe[src*="23.05%2C%2072.56"]').waitFor();
 await page.locator('#publish-property-btn').click();
 await page.getByText('Property updated successfully.').waitFor();
 await visit('/add-blog-article','form');
 await page.locator('[name=title]').fill('Test entry');
 await page.getByRole('button',{name:'Save changes'}).click();
 await page.getByText('Saved successfully.').waitFor();
 await visit('/faqs-management?id='+id,'form');
 await page.getByRole('button',{name:'Delete'}).click();
 await page.getByText('Record deleted.').waitFor();
 await visit('/admin-settings','form');
 await page.getByRole('button',{name:'Save changes'}).first().click();
 await page.getByText('Changes saved.').waitFor();
 await page.setViewportSize({width:390,height:844});
 await page.getByRole('button',{name:'Menu',exact:true}).click();
 await page.getByRole('button',{name:'Close admin menu'}).click();
 console.log('Writes',writes,'Mobile menu OK');
 for(const path of ['/','/listings','/blog-articles','/property/'+id]) await visit(path,'h1');
 await page.goto(root+'/cookie-consent-management',{waitUntil:'domcontentloaded'});
 await page.locator('#accept-all-btn').click();
 await page.reload({waitUntil:'domcontentloaded'});
 await page.locator('#ck-analytics').waitFor();
 assert.equal(await page.locator('#ck-analytics').isChecked(),true);
 await page.locator('#reject-btn').click();
 assert.equal(await page.locator('#ck-analytics').isChecked(),false);
 assert.deepEqual(errors,[]);
 console.log('Public smoke checks passed');
 } finally { await browser.close(); }
}
run().catch(e=>{console.error(e);process.exitCode=1;});
