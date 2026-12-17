const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const root = 'http://127.0.0.1:4198';
const id = '123456789abcdef123456789';
const second = 'abcdef123456789123456789';
const user = { id,name:'Customer test',email:'test@example.test',phone:'1234567890',role:'customer',savedProperties:[] };
const home = { _id:id,title:'Test apartment',location:{type:'Point',coordinates:[72.54,23.03]},price:2000,bedrooms:2,propertyType:'Apartment',listingType:'residential-sale',
  status:'Available',description:'Test listing',features:[],address:{street:'Street',area:'Area'},images:['hero_irlam_home.jpg','prop_apt_irlam_locks.jpg'] };
const rows = [home,{...home,_id:second,title:'Second home'}];
const booking = { _id:second,property:home,status:'Pending',preferredDate:'2035-05-01',preferredTimeSlot:'10:00',createdAt:'2030-01-01' };
const errors = [];
const writes = [];
async function run() {
 const browser = await chromium.launch({channel:'chrome',headless:true});
 const page = await browser.newPage();
 let signedIn=true;
 try {
   page.setDefaultTimeout(5000);
   page.on('pageerror',e=>errors.push(page.url()+' '+e.message));
   page.on('dialog',d=>d.accept());
   await page.addInitScript(()=>window.top===window && localStorage.setItem('irlam_token','fixture'));
   await page.route('**/*',async route=>{
     const req=route.request(), url=new URL(req.url());
     if(url.origin===root) return route.fulfill({path:/^\/assets\/[\w.-]+$/.test(url.pathname)?'dist'+url.pathname:'dist/index.html'});
     if(!url.pathname.startsWith('/api/')) return route.abort();
     const path=url.pathname.slice(5);
     let data=[],status=200;
     if (path==='auth/me' && !signedIn) status=401;
     if (path==='properties') data=rows;
     if (path==='properties/'+id) data=home;
     if (path==='properties/compare') data=rows.filter(row=>url.searchParams.get('ids').includes(row._id));
     if (path==='content/settings'||path==='properties/counts') data={};
     if(path==='users/dashboard') data={user,savedCount:rows.length,upcomingViewingsCount:1,activeEnquiriesCount:0,valuationsCount:0,savedProperties:rows,upcomingViewings:[booking],activeEnquiries:[],recentValuations:[]};
     if(path==='users/saved') data=rows;
     if(path==='viewings/availability') data={slots:['10:00','12:00'],closed:false};
     if(path==='viewings/my') data=[booking];
     if(path==='enquiries/my') data=[{_id:id,subject:'Question',adminReply:'Agency answer',status:'Replied'}];
     if(path==='valuations/my') data=[{_id:id,address:'Address',estimatedValueMin:1234,status:'Completed'}];
     if(!['OPTIONS','GET'].includes(req.method())) {
       const body = req.headers()['content-type']?.includes('application/json') ? req.postDataJSON() : {};
       writes.push([req.method(),path,body]);
       data=path==='viewings'?booking:{_id:id};
       if(path.endsWith('/reschedule')) Object.assign(booking,body,{status:'Rescheduled'});
       if(path.endsWith('/cancel')) booking.status='Cancelled';
     }
     return route.fulfill({status,json:{success:status===200,user,data,message:'Saved',saved:req.method()==='PUT',pagination:{pages:1,page:1,total:2}},
       headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, POST, PUT, DELETE, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type'}});
   });
   async function visit(path,selector='h1') {
     await page.goto(root+path,{waitUntil:'domcontentloaded'});
     await page.locator(selector).first().waitFor();
     assert.deepEqual(errors,[]);
   }
   const click = name => page.getByRole('button',{name,exact:true}).first().click();
   const field = name => page.locator('[name="'+name+'"]').first();
   await page.setViewportSize({width:1440,height:900});
   await visit('/property-map-view?id='+id,'#reject-btn');
   await page.locator('#reject-btn').click();
   await page.getByText('Get directions',{exact:true}).waitFor();
   assert.equal(await page.locator('iframe').count(),0);
   await visit('/cookie-consent-management','#ck-functional');
   await page.locator('#ck-functional').check();
   await click('Save preferences');
   await page.getByText('Preferences saved in this browser.').waitFor();
   await visit('/customer-dashboard','.dashboard-title');
   await visit('/','#tab-rent');
   const min = page.locator('#search-min-price');
   const max = page.locator('#search-max-price');
   await min.selectOption('15000000');
   await page.locator('#tab-rent').click();
   assert.equal(await min.inputValue(),'');
   assert.equal(await page.locator('#search-type option[value="commercial"]').count(),0);
   await min.selectOption('150000');
   await max.selectOption('100000');
   await page.locator('#search-panel button[type=submit]').click();
   assert.match(await page.locator('#search-feedback').innerText(),/Minimum price/);
   await page.locator('#tab-buy').click();
   assert.equal(await max.inputValue(),'');
   await page.locator('#tab-rent').click();
   await min.selectOption('85000');
   await max.selectOption('150000');
   await page.locator('#search-location').fill('Ahmedabad');
   await page.locator('#search-panel button[type=submit]').click();
   await page.waitForURL('**/listings?**');
   const rental = new URL(page.url()).searchParams;
   assert.deepEqual(['mode','keyword','minPrice','maxPrice'].map(k=>rental.get(k)),['Rent','Ahmedabad','85000','150000']);
   console.log('Homepage rental search passed');
   await visit('/listings?listingType=commercial-sale&page=2','article');
   const purpose = page.getByLabel('Purpose',{exact:true});
   assert.equal(await purpose.inputValue(),'commercial-sale');
   await field('propertyType').selectOption('office');
   await purpose.selectOption('Rent');
   assert.equal(await field('propertyType').inputValue(),'all');
   await field('keyword').fill('  Bodakdev,   Ahmedabad  ');
   await click('Search');
   await page.waitForURL(/mode=Rent/);
   const changed = new URL(page.url()).searchParams;
   assert.equal(changed.get('keyword'),'Bodakdev, Ahmedabad');
   assert.ok(!changed.has('listingType') && !changed.has('page'));
   await page.locator('.co-search summary').click();
   await field('minPrice').fill('10000');
   await field('maxPrice').fill('5000');
   await click('Search');
   await page.getByText('Minimum price cannot exceed maximum price.').waitFor();
   await purpose.selectOption('commercial-rent');
   assert.equal(await field('minPrice').inputValue(),'');
   await click('Search');
   await page.waitForURL(/listingType=commercial-rent/);
   await click('Reset filters');
   await page.waitForURL('**/listings');
   console.log('Category, purpose, location and reset checks passed');
   await visit('/advanced-property-search','article');
   await field('minSqFt').fill('1200');
   await field('maxSqFt').fill('900');
   await click('Search');
   await page.getByText('Minimum floor area cannot exceed maximum floor area.').waitFor();
   await field('maxSqFt').fill('1500');
   await field('area').fill('Bodakdev');
   await field('postcode').fill('380');
   await field('featured').check();
   await page.getByLabel('Search within a radius').check();
   await field('lat').fill('23.03');
   await field('lng').fill('72.54');
   await field('radiusKm').fill('3');
   await click('Search');
   await page.waitForURL(/radiusKm=3/);
   await page.reload();
   await page.getByText('Nearest first').waitFor();
   for (const [key,value] of Object.entries({area:'Bodakdev',postcode:'380',lat:'23.03',lng:'72.54',radiusKm:'3',minSqFt:'1200',maxSqFt:'1500'})) {
     assert.equal(await field(key).inputValue(),value);
   }
   assert.ok(await field('featured').isChecked());
   await click('Reset filters');
   await page.waitForURL('**/advanced-property-search');
   assert.equal(await field('minSqFt').inputValue(),'');
   assert.equal(await field('lat').count(),0);
   console.log('Advanced filters passed');
   await visit('/listings?mode=Rent&keyword=Ahmedabad&beds=2&page=3','article');
   const sort = page.getByLabel('Sort',{exact:true});
   assert.equal(await sort.inputValue(),'featured');
   for (const value of ['price-asc','price-desc','oldest','newest','beds-desc','views','featured']) {
     const requested = page.waitForRequest(req => {
       const url = new URL(req.url());
       return url.pathname === '/api/properties' && url.searchParams.get('sort') === value;
     });
     await sort.selectOption(value);
     const params = new URL((await requested).url()).searchParams;
     assert.equal(params.has('page'),false);
     assert.deepEqual(['mode','keyword','beds'].map(key=>params.get(key)),['Rent','Ahmedabad','2']);
     await page.locator('article').first().waitFor();
   }
   await visit('/commercial-properties-for-sale','article');
   await sort.selectOption('price-desc');
   await page.waitForURL(/sort=price-desc/);
   await page.reload();
   assert.equal(await sort.inputValue(),'price-desc');
   await click('Reset filters');
   await page.waitForURL('**/commercial-properties-for-sale');
   assert.equal(await sort.inputValue(),'featured');
   console.log('Instant sorting and filter persistence passed');
   await visit('/customer-dashboard','.dashboard-title');
   const links = page.locator('aside.co-side nav a');
   const paths = await links.evaluateAll(items => items.map(item => item.pathname));
   assert.ok(paths.length > 0);
   for (const path of paths) {
     await page.locator('aside.co-side nav a[href="'+path+'"]').click();
     await page.waitForURL(root+path);
     await page.locator('aside.co-side nav a.current[href="'+path+'"]').waitFor();
     assert.equal(await page.locator('aside.co-side').count(),1,path);
     assert.deepEqual(errors,[]);
   }
   console.log('Sidebar destinations passed',paths.length);
   await visit('/customer-dashboard','.dashboard-title');
   await click('Collapse sidebar');
   await click('Expand sidebar');
   await click('Account menu');
   await page.locator('#customer-account').waitFor();
   await page.keyboard.press('Escape');
   const accountPaths = ['/customer-dashboard','/customer-profile','/account-settings','/my-saved-properties',
     '/viewing-request-tracking','/viewing-request-details?id='+second,'/my-valuations',
     '/enquiry-history','/enquiry-details?id='+id];
   for (const width of [1440,390,768]) {
     await page.setViewportSize({width,height:900});
     if(width===390){
       await click('Dark mode');
       await click('Open customer menu');
       await page.getByRole('dialog').getByLabel('Find a page').fill('valuation');
       await page.getByRole('dialog').getByText('My Valuations',{exact:true}).waitFor();
       await page.keyboard.press('Escape');
     }
     for(const path of [...accountPaths,'/listings','/property/'+id,'/compare-properties?ids='+id+','+second,
       '/book-a-viewing?id='+id,'/property-image-gallery?id='+id,'/property-map-view?id='+id,'/blog-articles']){
       await visit(path);
       await page.waitForFunction(()=>!document.body.innerText.includes('Loading'));
       assert.equal(await page.locator('.co-workspace').getAttribute('data-theme'),width===1440?'light':'dark');
       const overflow=await page.locator('.customer-main').evaluate(el=>el.scrollWidth-el.clientWidth);
       assert.ok(overflow<=1,path+' at '+width+'px overflows by '+overflow);
       if(process.env.CUSTOMER_SHOTS && !path.includes('?') && !path.includes('/property/'))
         await page.screenshot({path:process.env.CUSTOMER_SHOTS+'/'+width+path.slice(1)+'.png'});
     }
   }
   console.log('Customer layouts passed at 1440, 390 and 768px');
   await click('Dark mode');
   await page.setViewportSize({width:1280,height:840});
   await visit('/my-saved-properties','.saved-card');
   await page.getByLabel('Search saved properties').fill('second');
   assert.equal(await page.locator('.saved-card').count(),1);
   await page.getByLabel('Sort saved properties').selectOption('low');
   await visit('/enquiry-history','article');
   await page.getByLabel('Search requests').fill('no match');
   await click('Clear filters');
   await page.getByText('View details',{exact:true}).click();
   await page.getByText('Back to list',{exact:true}).waitFor();
   await visit('/customer-profile','form');
   await field('name').fill('Updated');
   await click('Save profile');
   await page.getByText('Profile updated.').waitFor();
   await visit('/account-settings','form');
   await field('listings').check();
   await click('Save preferences');
   await page.getByText('Preferences saved.').waitFor();
   await visit('/listings','article');
   await page.locator('.co-search summary').click();
   await field('beds').fill('2');
   await click('Search');
   await page.waitForURL(/beds=2/);
   await click('Reset filters');
   await page.waitForURL('**/listings');
   await click('Save property');
   await click('Remove from saved');
   await page.getByRole('button',{name:'Save property',exact:true}).first().waitFor();
   await visit('/my-saved-properties','.saved-card');
   await visit('/compare-properties?ids='+id,'table');
   await page.getByLabel('Property',{exact:true}).selectOption(second);
   await page.getByText('Second home',{exact:true}).first().waitFor();
   await visit('/property-image-gallery?id='+id,'section img');
   await click('Next');
   await page.getByText('2 of 2').waitFor();
   await visit('/property-map-view?id='+id,'iframe');
   assert.match(await page.locator('iframe').getAttribute('src'),/23.03%2C%2072.54/);
   assert.match(await page.getByText('Get directions',{exact:true}).getAttribute('href'),/destination=23.03%2C%2072.54/);
   await visit('/property/'+id);
   await click('Make an Enquiry');
   await field('message').fill('Test enquiry');
   await click('Send request');
   await page.getByText('View enquiry').waitFor();
   await visit('/book-a-viewing?id='+id,'form');
   await field('preferredDate').fill('2035-05-01');
   await field('preferredTimeSlot').selectOption('10:00');
   await click('Send request');
   await page.waitForURL('**/viewing-request-confirmed');
   await visit('/viewing-request-tracking','article');
   await click('Reschedule');
   await field('preferredDate').fill('2035-06-01');
   await field('preferredTimeSlot').selectOption('12:00');
   await click('Request new time');
   await page.getByText('Rescheduled',{exact:true}).last().waitFor();
   await click('Cancel viewing');
   await page.getByText('Cancelled',{exact:true}).last().waitFor();
   await visit('/enquiry-history','article');
   await page.getByText(/Agency answer/).waitFor();
   await visit('/my-valuations','article');
   for(const path of ['contact-us','buyer-services','tenant-services','seller-services','landlord-services','mortgage-financial-services-enquiry','let-your-property','sell-your-property','property-valuation-request']){
     await visit('/'+path,'form');
     const fields={name:'Test',phone:'1234567890',email:'guest@example.test',message:'Test message',address:'Street',postcode:'ABC',subject:'Viewing'};
     for(const [key,value] of Object.entries(fields)) if(await field(key).count()) await field(key).fill(value);
     await page.locator('form button[type=submit]').click();
     await page.getByText('Request received',{exact:true}).waitFor();
     assert.equal(writes.at(-1)[1],['sell-your-property','property-valuation-request'].includes(path)?'valuations':'enquiries');
   }
   await page.setViewportSize({width:390,height:844});
   await visit('/customer-profile','form');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   signedIn=false;
   await visit('/listings','article');
   await page.locator('.co-bar').getByText('Sign in').waitFor();
   await visit('/book-a-viewing?id='+id,'form');
   await field('email').waitFor();
   await page.goto(root+'/account-settings',{waitUntil:'domcontentloaded'});
   await page.waitForURL('**/login');
   assert.deepEqual(errors,[]);
   console.log('Customer browser checks passed',writes.map(([method,path])=>method+' '+path));
 } catch(e) {
   console.error(page.url(),errors,(await page.locator('body').innerText()).slice(-270));
   throw e;
 } finally {await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
