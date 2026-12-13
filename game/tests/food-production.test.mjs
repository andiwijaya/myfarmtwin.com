import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {calculateDesign, newDesignFrom, validateInput} from '../../hydroponic/engine.js';
import {aquaponic,validateFilterGeometry} from '../../hydroponic/aquaponic-design.js';
import {advance,describePlots,endOfDemo,harvestDay,makePlan,makeRun,monthDays,planInputs,planQuery,plantBatch,readyCount,scenario} from '../../tanam-di-tanah/singkong-model.js';

const bytes=path=>readFileSync(new URL('../../'+path,import.meta.url));
const content=path=>bytes(path).toString().replaceAll('\r\n','\n');
const nft=JSON.parse(content('hydroponic/designs/nft-30-lubang.json'));
const receipt=JSON.parse(content('dist/hydroponic/build-info.json'));
const count=(markup,pattern)=>[...markup.matchAll(pattern)].length;

test('Both homepages offer one direct game link above four designs and no WebGL entry',()=>{
  for(const path of ['dist/index.html','dist/id/index.html']){
    const body=content(path);
    assert.equal(count(body,/<h1\b/g),1);
    assert.equal(count(body,/class="game-card" href="\/play\/"/g),1);
    assert.ok(body.indexOf('class="game-card"')<body.indexOf('id="home-food-examples"'));
    assert.equal(count(body,/class="home-food-tile"/g),4);
    assert.equal(count(body,/class="design-share"/g),4);
    assert.equal(count(body,/data-hydro-event="food_example_click"/g),4);
    assert.doesNotMatch(body,/home-food-rail|three\.js|<canvas|\/play\/assets|viewer\.js/);
    for(const slug of ['nft','aqua','kolam','singkong'])assert.ok(body.includes('/art/'+slug+'-384-v1.webp'));
    for(const name of ['farm-mobile-v1.webp','farm-wide-v1.webp','farm-share-v1.jpg'])assert.ok(body.includes(name));
    for(const tile of body.matchAll(/class="home-food-tile" href="([^"]+)"/g)){
      assert.ok(tile[1].endsWith('?from=home'));
      assert.ok(receipt.sha256[tile[1].split('?')[0]+'index.html']);
    }
  }
});

test('Seven independent educational figures remain outside the viewers and match checked-in artwork',()=>{
  const figures=[];
  for(const path of Object.keys(receipt.sha256).filter(p=>p.endsWith('/index.html'))){
    const markup=content('dist'+path);
    assert.equal(count(markup,/<h1\b/g),1,path);
    for(const [,slug] of markup.matchAll(/data-illustration="(\w+)"/g)){
      assert.match(markup,new RegExp(slug+'-1080-v1.webp[^>]+alt="[^"]+"'));
      figures.push(slug);
    }
    const ids=[...markup.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
    for(const anchor of markup.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(anchor[1]),path+'#'+anchor[1]);
    assert.ok(markup.includes('rel="canonical"'));
    for(const ld of markup.matchAll(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/g))assert.ok(JSON.parse(ld[1]));
  }
  assert.deepEqual(figures.sort(),['akar','drum','fase','pancuran','pompa','rotasi','teras']);
  const art=Object.keys(receipt.sha256).filter(p=>p.startsWith('/hydroponic/art/'));
  assert.equal(art.length,25);
  for(const path of art){
    const image=bytes(path.slice(1));
    assert.deepEqual(image,bytes('dist'+path));
    const limit=path.includes('wide')?450:path.includes('mobile')?250:/-(384|768)-/.test(path)?100:200;
    assert.ok(image.length<=1024*limit,path);
  }
  for(const [path,hash] of Object.entries(receipt.sha256)){
    const raw=/\.(?:jpg|png|webp)$/.test(path)?bytes('dist'+path):content('dist'+path);
    assert.equal(createHash('sha256').update(raw).digest('hex'),hash,path);
  }
});

test('NFT geometry and hydraulics agree across both viewers, draft changes and invalid inputs',()=>{
  const m=calculateDesign(nft);
  assert.equal(m.holeCount,30);
  assert.equal(m.targetLpm,1.25);
  assert.equal(m.flowLpm,1.25);
  assert.deepEqual(m.issues,[]);
  assert.equal(m.channels.length,5);
  for(const ch of m.channels){
    assert.equal(ch.holes.length,6);
    assert.equal(ch.inlet.y-ch.outlet.y,30);
    assert.equal(ch.holes[1].fromInlet-ch.holes[0].fromInlet,220);
  }
  assert.equal(calculateDesign(newDesignFrom(nft)).holeCount,12);
  assert.equal(calculateDesign({...nft,holesPerChannel:5}).holeCount,25);
  assert.ok(calculateDesign({...nft,tankZ:nft.rackZ}).issues.length);
  assert.ok(calculateDesign({...nft,rackRotation:90}).issues.length);
  assert.ok(validateInput({...nft,pump:'absent'}).length);
  assert.ok(validateInput({...nft,siteDepth:NaN}).length);
  const pub=content('hydroponic/public-nft.js');
  assert.doesNotMatch(pub,/localStorage|sessionStorage|indexedDB/);
  for(const source of [pub,content('hydroponic/planner.js')])assert.ok(source.includes('./view3d.js'));
});

test('Aquaponic geometry, five inspection points and two receiving pond levels',()=>{
  validateFilterGeometry();
  assert.equal(aquaponic.filters.length,2);
  assert.deepEqual(aquaponic.beds.map(b=>b.pots.length),[6,6]);
  assert.deepEqual([aquaponic.design.siteWidth,aquaponic.design.siteDepth],[3600,2600]);
  const aq=content('dist/hydroponic/desain/akuaponik-nila/index.html');
  assert.deepEqual([...aq.matchAll(/data-step="(.*?)"/g)].map(m=>m[1]),['pond','solids','bio','beds','return']);
  const pond=content('dist/kolam-ikan/artikel/kolam-bertingkat-1x2/index.html');
  for(const part of ['1.000 L','195 L','125 L','1.320','50 cm','30 cm','25 cm'])assert.ok(pond.includes(part));
  assert.equal(count(pond,/data-basin-row=/g),3);
  assert.equal(count(pond,/data-basin="/g),5);
  assert.match(pond,/download[^>]*>/);
});

test('Cassava cohorts, leap calendar, limited season, daily harvest, URL and simulation horizon',()=>{
  const p=makePlan(scenario);
  assert.deepEqual([p.area,p.perPlot,p.mature,p.perDay],[1134,80,64,2]);
  const ready=makeRun(p,true);
  assert.equal(harvestDay(p,ready),2);
  assert.equal(harvestDay(p,ready),0);
  assert.equal(readyCount(p,ready),62);
  assert.equal(describePlots(p,ready)[0].count,62);
  advance(p,ready,1);
  assert.equal(harvestDay(p,ready),2);
  assert.equal(monthDays('2028-02',0),29);
  const empty=makeRun(p,false);
  assert.equal(plantBatch(p,empty),true);
  assert.equal(plantBatch(p,empty),false);
  assert.equal(describePlots(p,empty)[0].phase,'stek');
  advance(p,empty,31);
  assert.equal(describePlots(p,empty)[0].phase,'tumbuh');
  advance(p,empty,2000);
  assert.equal(empty.month,endOfDemo);
  assert.equal(harvestDay(p,empty),0);
  const input=planInputs({...scenario,start:'2028-02',unit:'kg',target:6,spacing:1.2,season:1,width:3,depth:3});
  assert.deepEqual(planInputs(Object.fromEntries(new URLSearchParams(planQuery(input)))),input);
  const constrained=makePlan(input);
  assert.equal(constrained.perDay,4);
  assert.ok(constrained.perPlot<constrained.suggested);
  assert.equal(plantBatch(constrained,makeRun(constrained,false)),false);
});
