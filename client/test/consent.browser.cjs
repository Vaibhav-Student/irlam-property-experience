// Run after npm run build. Uses an isolated Chromium profile and loopback fixtures.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const assert = require('node:assert/strict');

async function checks() {
  const results = document.querySelector('pre');
  const pause = () => new Promise(resolve => setTimeout(resolve,50));
  async function wait(fn,label) {
    for(let n=0;n<80;n++) {
      if(fn()) return;
      await pause();
    }
    throw Error(label);
  }
  const pass = label => { results.textContent += label+'\n'; };
  const key='irlam_cookie_preferences';
  const frame = document.createElement('iframe');
  frame.width=1280;
  frame.height=800;
  document.body.append(frame);
  const get = selector => frame.contentDocument?.querySelector(selector);
  const click = selector => get(selector).click();
  const map = () => get('iframe[src*="maps.google.com"]');
  const banner = () => get('.consent-banner');
  const saved = () => JSON.parse(localStorage.getItem(key));
  async function load(url='/irlam-area-guide') {
    await new Promise(resolve=>{frame.onload=resolve;frame.src=url;});
    await wait(()=>get('h1'),'app did not load '+url);
    await pause();
  }
  try {
    await load();
    if (!banner() || map()) throw Error('first visit');
    click('#reject-btn');
    await wait(()=>!banner(),'reject');
    await load();
    if(banner()||map()||saved().functional) throw Error('reject after reload');
    pass('First visit and rejection persisted');
    localStorage.removeItem(key);
    await wait(banner,'reset');
    click('#accept-all-btn');
    await wait(map,'accept');
    if(!saved().marketing||!saved().analytics) throw Error('accept all');
    await load();
    await wait(map,'accepted reload');
    pass('Accept all and reload');
    const second=document.createElement('iframe');
    second.src='/cookie-consent-management';
    document.body.append(second);
    const settings = selector => second.contentDocument?.querySelector(selector);
    await wait(()=>settings('#ck-functional')?.checked,'settings');
    if(settings('.consent-banner')) throw Error('duplicate banner');
    settings('#ck-analytics').click();
    await load('/cookie-consent-management');
    click('#reject-btn');
    await wait(()=>!settings('#ck-functional').checked,'stale settings after withdrawal');
    settings('.consent-card button[type=submit]').click();
    if(saved().functional) throw Error('stale draft restored consent');
    await load();
    await wait(()=>settings('#ck-functional') !== null,'settings restored');
    if(map()) throw Error('withdrawal on reload');
    settings('#accept-all-btn').click();
    await wait(map,'map restored from second document');
    settings('#reject-btn').click();
    await wait(()=>!map(),'withdrawal');
    pass('Withdrawal in another browser document removed map');
    frame.width=390;
    frame.height=720;
    localStorage.setItem(key,'bad JSON');
    await wait(banner,'corrupt data');
    click('.consent-edit');
    await wait(()=>get('#ck-functional'),'customise');
    if(banner().scrollWidth>banner().clientWidth+1 || map()) throw Error('mobile layout or default consent');
    click('#ck-analytics');
    click('.consent-card button[type=submit]');
    await wait(()=>!banner(),'custom save');
    if(map()||!saved().analytics||saved().functional||saved().marketing) throw Error('granular');
    pass('Mobile custom consent, corrupt storage and analytics-only choice');
    await load('/cookie-consent-management');
    click('#ck-functional');
    click('.consent-card button[type=submit]');
    await load();
    await wait(map,'custom functional');
    pass('Functional consent enabled map');
    await load('/irlam-area-guide?blocked=1');
    await wait(banner,'blocked storage');
    click('#reject-btn');
    await wait(()=>get('.consent-warning'),'temporary notice');
    if(map()) throw Error('blocked storage map');
    await load('/cookie-consent-management?blocked=1');
    click('#accept-all-btn');
    await wait(()=>get('.consent-card [role=alert]'),'blocked storage settings warning');
    pass('Blocked storage fallback');
    pass('ALL PASSED');
  } catch(e) { pass('FAIL '+e.message); }
}
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/test')return res.end('<!doctype html><pre></pre><script>('+checks.toString()+')()</script>');
  if(/^\/assets\/[\w.-]+$/.test(url.pathname)){
    const file='dist'+url.pathname;
    if(!fs.existsSync(file)){res.writeHead(404);return res.end();}
    res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'image/jpeg');
    return res.end(fs.readFileSync(file));
  }
  res.setHeader('Content-Type','text/html');
  res.setHeader('Content-Security-Policy',"connect-src 'self'; frame-src 'none'; font-src 'none'; img-src 'self' data:");
  const setup = '<script>if(location.search.includes("blocked=1")) for(const name of ["localStorage","sessionStorage"]) Object.defineProperty(window,name,{get(){throw new DOMException("Storage blocked","SecurityError")}});</script>';
  res.end(fs.readFileSync('dist/index.html','utf8').replace(/<link[^>]*https:[^>]*>/g,'').replace('<head>','<head>'+setup));
});
async function run(){
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'irlam-consent-'));
  try {
    server.listen(0,'127.0.0.1');
    await once(server,'listening');
    const browser=spawn(process.env.BROWSER_EXE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
      ['--headless','--no-first-run','--disable-background-networking','--user-data-dir='+profile,'--virtual-time-budget=28000','--dump-dom','http://127.0.0.1:'+server.address().port+'/test'],
      {windowsHide:true,timeout:45000});
    let html='';
    browser.stdout.on('data',buf=>{html+=buf});
    browser.stderr.resume();
    const [code]=await once(browser,'close');
    const result=html.match(/<pre>([\s\S]*?)<\/pre>/)?.[1] || 'No results, browser exit '+code;
    console.log(result);
    assert.ok(result.includes('ALL PASSED'));
  } finally {
    server.close();
    if(path.dirname(profile)===path.resolve(os.tmpdir()) && path.basename(profile).startsWith('irlam-consent-'))
      fs.rmSync(profile,{recursive:true,force:true,maxRetries:5});
  }
}
run().catch(e=>{console.error(e.message);process.exitCode=1});
