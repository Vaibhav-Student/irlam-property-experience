const { chromium } = require('playwright');
const assert = require('node:assert/strict');

async function run() {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {
    const page = await browser.newPage();
    const root = 'http://127.0.0.1:4198';
    const settings = {agencyName:'Test agency',phone:'1234567890',email:'agency@example.test'};
    const errors = [];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('dialog',d=>d.accept());
    page.setDefaultTimeout(6000);
    await page.route('**/*',route=>{
      const req = route.request();
      const url = new URL(req.url());
      if (url.origin===root) return route.fulfill({path:url.pathname.startsWith('/assets/')?'dist'+url.pathname:'dist/index.html'});
      if (!url.pathname.startsWith('/api/')) return route.abort();
      if (req.method()==='PUT' && url.pathname==='/api/admin/settings') Object.assign(settings,req.postDataJSON());
      const user = {name:'Test admin',role:'admin',savedProperties:[]};
      return route.fulfill({headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,PUT,OPTIONS','Access-Control-Allow-Headers':'Authorization,Content-Type'},
        json:{success:true,user,data:url.pathname.endsWith('/settings')?settings:[]}});
    });
    await page.goto(root);
    await page.locator('header a[href="/about-us"]:visible').first().click();
    await page.getByRole('heading',{name:'Test agency'}).waitFor();
    assert.equal(await page.locator('footer a[href="/about-us"]').count(),1);
    assert.equal(await page.locator('.about-services a[href^="/"]').count(),4);
    await page.evaluate(()=>localStorage.setItem('irlam_token','test-session'));
    await page.goto(root+'/homepage-content-management');
    for(const name of ['aboutIntro','aboutMission','aboutVision']) await page.locator('[name="'+name+'"]').fill('Published '+name);
    await page.getByRole('button',{name:'Save changes'}).click();
    await page.getByText('Changes saved.').waitFor();
    await page.evaluate(()=>localStorage.removeItem('irlam_token'));
    await page.goto(root+'/about-us');
    for(const name of ['aboutIntro','aboutMission','aboutVision']) await page.getByText('Published '+name,{exact:true}).waitFor();
    for(const width of [1440,1024,390]) {
      await page.setViewportSize({width,height:844});
      assert.ok(await page.locator('.customer-main').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    }
    await page.getByRole('button',{name:'Open customer menu'}).click();
    await page.locator('dialog a.current[href="/about-us"]').waitFor();
    assert.deepEqual(errors,[]);
    console.log('About Us navigation, editing, publishing and responsive checks passed');
  } finally { await browser.close(); }
}
run().catch(e=>{console.error(e);process.exitCode=1;});
