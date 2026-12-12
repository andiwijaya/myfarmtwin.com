import {CozySession,COZY_WATCH_KEYS} from './cozy-storage.js';
import {cropReady,growthPercent} from './cozy-garden.js';
import {FarmIntents} from './cozy-intents.js';
import {FarmAudio} from './cozy-audio.js';
import {isVillageKind,VILLAGE_CATALOG,categories,goals,badges,modules} from './cozy-catalog.js';
import {production,giftAvailable,productSlots,waterLimit,moduleReason,earnedBadges} from './cozy-village.js';
import {goodsNames,RECIPES,ingredients,recipeQuote} from './cozy-products.js';
import {people,neighbors,specialist,calendar,fairs,relation} from './cozy-calendar.js';
import {pictures,capture,changePhoto} from './cozy-album.js';
const mixer=new FarmAudio();
import {COZY_BUILD_CATALOG,COZY_CROPS,COZY_GOODS,COZY_COSTS,COZY_SUPPLIES,COZY_LAND_BOUNDS,COZY_FOOD_MENU,buildPrice,quoteLot,quoteAnimal,facilityCapacity,houseSalesCoins,sameFoodOrder,forecastIrrigation,quoteBeds,nextHarvest,basketQuote,dispatchCozy} from './cozy-domain.js';
import {HOUSE_CLEARANCE,HOUSE_KIND,HOUSE_LEVELS,HOUSE_SITE} from './cozy-houses.js';
import {findPlacement} from './cozy-placement.js';
import {browserStorage} from './storage.js';
import {withSaveLock,writeLockAvailable} from './save-lock.js';
import {CozyWorld} from './cozy-world.js';
import {handleCameraResetShortcut,cameraResetShortcutHints,cameraGestureHint} from './cozy-camera-shortcuts.js';
import {watchCameraGestureInput} from './cozy-camera-gesture-input.js';

/** @param {string} id */
function el(id){const e=document.getElementById(id);if(!e)throw Error('Missing interface '+id);return e;}
/** @param {string} id */const input=id=>/** @type {HTMLInputElement} */(el(id));
/** @param {string} id */const dialog=id=>/** @type {HTMLDialogElement} */(el(id));
/** @type {'id'|'en'} */let language='id';try{language=localStorage.getItem('myfarmtwin.locale')==='en'?'en':'id';}catch{/* Optional preference. */}
// UI preference stays separate from all farm progress and migration keys.
const toolbarPreferenceKey='myfarmtwin.ui.toolbar-expanded.v1';
const toolbar=/** @type {HTMLDetailsElement} */(el('farm-toolbar'));
try{toolbar.open=localStorage.getItem(toolbarPreferenceKey)==='expanded';}catch{/* Optional preference. */}
let lastToolbarOpen=toolbar.open;
toolbar.addEventListener('toggle',()=>{
 const open=toolbar.open;if(open===lastToolbarOpen)return;
 lastToolbarOpen=open;
 try{localStorage.setItem(toolbarPreferenceKey,open?'expanded':'collapsed');}catch{/* Keep native controls usable when preference storage is unavailable. */}
});
/** @param {string} id @param {string} en */const L=(id,en)=>language==='id'?id:en;
/** @param {number} n @param {number} [digits] */const fmt=(n,digits=0)=>Number(n).toLocaleString(language,{maximumFractionDigits:digits});
/** @param {string} tag @param {string} [text] @param {string} [className] */
function node(tag,text='',className=''){const e=document.createElement(tag);e.textContent=text;e.className=className;return e;}
/** @param {string} label @param {()=>unknown} action @param {string} [name] @param {string} [className] */
function button(label,action,name='',className=''){const b=document.createElement('button');b.type='button';b.textContent=label;b.className=className;if(name)b.dataset.action=name;b.addEventListener('click',()=>{void action();});return b;}
/** @param {HTMLElement} host @param {string} label @param {string} value */
function stat(host,label,value){const row=node('div','','stat-row');row.append(node('span',label),node('strong',value));host.append(row);}
/** @param {string} kind */
function name(kind){if(isVillageKind(kind))return L(...VILLAGE_CATALOG[kind].label);if(Object.hasOwn(goodsNames,kind))return L(...goodsNames[kind]);if(kind==='garden')return L('Kebun','Garden');return /** @type {Record<string,string>} */({bed:L('Petak kebun','Garden bed'),barn:L('Kandang sapi','Cow barn'),coop:L('Kandang ayam','Chicken coop'),goatShelter:L('Kandang kambing','Goat shelter'),pond:L('Kolam ikan','Fish pond'),market:L('Pasar','Farm market'),house:L('Rumah','Home'),pump:L('Pompa air','Water pump'),tree:L('Pohon kelapa','Palm tree'),banana:L('Pohon pisang','Banana plant'),grass:L('Rumput tropis','Tropical grass'),path:L('Jalan setapak','Footpath'),fence:L('Pagar kayu','Timber fence'),lettuce:L('Selada','Lettuce'),tomato:L('Tomat','Tomato'),corn:L('Jagung','Corn'),egg:L('Telur','Egg'),milk:L('Susu','Milk'),fish:L('Ikan nila','Tilapia'),cow:L('Sapi','Cow'),chicken:L('Ayam','Chicken'),goat:L('Kambing','Goat')})[kind]||kind;}
const url=new URL(location.href);
const qaBuild=Boolean(/** @type {{MYFARMTWIN_COMMON_ENGINE_QA?:boolean}} */ (globalThis).MYFARMTWIN_COMMON_ENGINE_QA);
const nativeRequested=url.searchParams.get('engine')==='native';
const namedQa=qaBuild&&!nativeRequested&&url.searchParams.has('qa-session');
const writable=writeLockAvailable();
const native=new CozySession(browserStorage(writable),{writable});
/** @type {Awaited<ReturnType<typeof import('./cozy-common-engine.js').openCozyCommonEngine>>|null} */
let engineSession=null;
if (namedQa) {
  try {
    const api=await import('./cozy-common-engine.js');
    const database=api.commonEngineQaDatabase(url);
    if (!database) throw new Error('Invalid loopback QA slot');
    engineSession=await api.openCozyCommonEngineQa(indexedDB,database);
    document.body.dataset.commonEnginePilot='0.3.0';
  } catch (error) {
    el('loading-title').textContent='Sesi QA tidak bisa dibuka';
    el('loading-detail').textContent='Gunakan alamat preview lokal dan nama sesi QA yang valid.';
    el('retry').hidden=false;
    el('retry').addEventListener('click',()=>location.reload());
    document.body.dataset.cozyReady='error';
    throw error;
  }
} else if (!nativeRequested&&!native.readOnly) {
  try {
    const api=await import('./cozy-common-engine.js');
    const database=api.commonEngineDefaultDatabase(url,qaBuild);
    if (database) engineSession=await api.openCozyCommonEngineDefault(native,database);
  } catch (error) {
    console.warn('Common Engine could not open; using the native save.',error);
  }
}
const session=engineSession??native;
document.body.dataset.farmRuntime=engineSession?'common-engine':'native';
if(engineSession)document.body.dataset.commonEngineVersion='0.3.0';
/** @type {CozyWorld|null} */let world=null;
let assetRequest=0;
/** Wait for unowned models before committing a purchase. Navigation cancels
 * the pending intent, never a purchase that already reached storage.
 * @param {string} kind */
async function prepareModels(kind){
 const id=++assetRequest;
 const status=el('save-status');
 if(!world)return false;
 status.textContent=L('Menyiapkan model…','Preparing models…');
 try{
  await world.ensureKind(kind);
  return !disposed&&id===assetRequest;
 }catch(error){
  if(!disposed&&id===assetRequest){
   const message=L('Model belum termuat. Coba lagi. Saldo dan stok tetap aman.','Model unavailable. Try again. Your coins and supplies are safe.');
   toast(message);
   el('data-status').textContent=message;
   console.warn('Facility request failed',error);
  }
  return false;
 }finally{
  if(!disposed)renderSaveStatus();
 }
}
const intents = new FarmIntents();
let selected='overview',busy=false,clockBusy=false,running=false,disposed=false,toastTimer=0,importConfirmed=false,recoverConfirmed=false;
/** @type {{item:any,mode:'move'|'build'}|null} */let placement=null;
const root=el('care-content');
const desktopFarm=matchMedia('(min-width:1001px), (min-width:761px) and (hover:hover) and (pointer:fine)');
const farmApp=el('app'),carePanel=el('care'),careToggle=el('care-toggle');

/** @param {boolean} open */
function setCareOpen(open){

 farmApp.dataset.careOpen=String(open);
 careToggle.setAttribute('aria-expanded',String(open));
}

function closeCare(){
 setCareOpen(false);
 careToggle.focus({preventScroll:true});
}

careToggle.addEventListener('click',()=>{
 if(farmApp.dataset.careOpen==='true')closeCare();
 else{setCareOpen(true);carePanel.focus({preventScroll:true});}
});
el('care-close').addEventListener('click',closeCare);
carePanel.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&!placement){event.stopPropagation();closeCare();}
});
document.querySelector('.skip')?.addEventListener('click',event=>{

 event.preventDefault();
 setCareOpen(true);
 carePanel.focus({preventScroll:true});
});
desktopFarm.addEventListener('change',()=>{
 if(carePanel.contains(document.activeElement))setCareOpen(true);
});
/** @param {string} message */
function toast(message){el('toast').textContent=message;el('toast').classList.add('visible');window.clearTimeout(toastTimer);toastTimer=window.setTimeout(()=>el('toast').classList.remove('visible'),4200);}
/** @param {string} error */
function explain(error){const pair=/** @type {Record<string,[string,string]>} */({
 ingredientsMissing:['Bahan atau mutu belum cukup. Periksa resep dan gudang.','Check ingredients and quality in storage.'],
 badName:['Gunakan hingga 24 karakter tanpa tanda kontrol.','Use up to 24 characters without control marks.'],
 storageFull:['Slot olahan penuh. Jual produk atau tambah gudang.','Product slots full. Sell goods or add a warehouse.'],
 visitorsFull:['Maksimal satu rombongan per hari, hingga tiga orang.','Only one group of up to three guests each day.'],
 productionBusy:['Proses sudah berjalan. Ambil hasilnya dulu.','Already processing. Collect the output first.'],
 lockedGift:['Selesaikan tiga pesanan Bu Sari.','Complete three orders for Bu Sari.'],
 occupied:['Petak sudah ditanami.','This bed is occupied.'],invalidPlot:['Pilih petak yang tersedia.','Choose a valid bed.'],
 waterReserved:['Air ini dicadangkan untuk ternak. Ubah batas di pompa atau isi ulang.','That water is reserved for livestock. Adjust the pump reserve or refill.'],
 houseSalesRequired:['Saldo hasil penjualan belum cukup. Jual hasil farm untuk melanjutkan.','Your sales balance is too low. Sell farm produce to continue.'],
 houseLivestockClearance:[`Sisakan minimal ${HOUSE_CLEARANCE} m antara lahan rumah dan kandang.`,`Leave at least ${HOUSE_CLEARANCE} m between the home plot and livestock buildings.`],
 houseNotBuilt:['Bangun rumah kecil terlebih dahulu.','Build the cottage first.'],
 houseLevelChanged:['Tingkat rumah sudah berubah. Periksa biaya upgrade terbaru.','The house level changed. Check the latest upgrade price.'],
 houseMax:['Rumah sudah mencapai tingkat tertinggi.','Your house is at its highest level.'],
 foodOrderActive:['Ambil pesanan sebelumnya di pasar sebelum memesan lagi.','Collect the previous meal at the market before ordering again.'],
 foodOrderUnavailable:['Pesanan ini belum tersedia untuk diambil.','This meal is not ready for pickup.'],
 foodMarketMissing:['Bangun pasar untuk menerima pesanan.','Build a market to receive orders.'],
 invalidMeal:['Pilihan makanan tidak tersedia.','This meal is unavailable.'],
 quoteExpired:['Harga berubah karena progres farm berubah. Coba lagi untuk harga terbaru.','Farm progress changed. Try again with the current quote.'],spoiledProduce:['Hasil lama ini sudah tidak layak jual. Kamu dapat membuangnya.','This legacy produce cannot be sold. You can discard it.'],upgradeFirst:['Upgrade fasilitas untuk membuka perawatan otomatis.','Upgrade this facility to unlock automatic care.'],noCoins:['Koin belum cukup. Jual hasil atau penuhi pesanan terlebih dahulu.','Not enough coins. Sell produce or complete an order first.'],noSeeds:['Benih habis. Beli benih di panel kebun.','No seeds left. Buy seeds in the garden panel.'],noWater:['Air habis. Isi persediaan air bersama.','No water left. Refill your shared water supply.'],noFeed:['Stok pakan habis. Beli pakan terlebih dahulu.','No feed in storage. Buy a feed package first.'],notReady:['Belum siap dipanen atau dikumpulkan. Rawat kebutuhan dan majukan waktu.','Not ready yet. Meet the needs and advance farm time.'],orderMissing:['Pesanan sudah selesai atau tidak tersedia.','This order is completed or unavailable.'],orderStock:['Hasil untuk pesanan belum lengkap.','You do not have all the produce for this order.'],noOrderStock:['Hasil untuk pesanan belum lengkap.','You do not have all the produce for this order.'],layoutOccupied:['Posisi bertabrakan dengan fasilitas lain.','This position overlaps another facility.'],layoutOutsideFarm:['Posisi di luar lahan milikmu. Perluas lahan atau pilih posisi lain.','Outside your owned land. Expand or choose another position.'],layoutAccess:['Sisakan ruang akses di depan pintu bangunan.','Leave access space in front of the building entrance.'],layoutInvalid:['Posisi atau tata letak tidak valid.','Invalid position or layout.'],farmFull:['Batas fasilitas ini sudah tercapai.','The limit for this facility has been reached.'],animalCapacity:['Kandang sudah penuh. Tingkatkan kapasitas terlebih dahulu.','This facility is full. Upgrade its capacity first.'],capacity:['Kapasitas fasilitas sudah penuh.','This facility is full.'],starterUsed:['Kit awal sudah digunakan. Tambah fasilitas melalui Tata lahan.','The starter kit has been used. Add a facility in Arrange farm.'],feedFull:['Tempat pakan masih penuh.','The feeder is still full.'],waterFull:['Tempat air atau persediaan masih penuh.','The water container or supply is still full.'],alreadyWet:['Tanah masih cukup basah.','The soil is already moist.'],alreadyClean:['Fasilitas sudah bersih.','The facility is already clean.'],noWaterNeeded:['Belum ada tanaman yang membutuhkan air.','No growing crops need watering.'],staleQuote:['Harga berubah karena progres farm berubah. Coba lagi untuk harga terbaru.','Farm progress changed. Try again with the current quote.'],staleCommand:['Farm sudah berubah. Coba tindakan lagi.','Farm progress changed. Try the action again.'],saveConflict:['Farm berubah di tab lain. Muat ulang untuk melanjutkan dengan progres terbaru.','Your farm changed in another tab. Reload to use its latest progress.'],saveUnavailable:['Penyimpanan gagal. Perubahan belum diterapkan; data asli tetap dilindungi.','Storage failed. Changes were not applied; original data remains protected.'],saveCorrupt:['Progres tidak dapat dibaca. Tampilkan cadangan atau pulihkan salinan sebelumnya.','Progress could not be read. Export or recover the previous backup.'],saveNewer:['Progres dibuat oleh versi yang lebih baru. Simpan cadangan dan gunakan versi terbaru.','This save is from a newer version. Keep a backup and use the latest release.'],saveReadOnly:['Browser ini hanya dapat membaca progres. Ekspor cadangan tetap tersedia.','This browser can only read progress. Backup export remains available.'],saveImportInvalid:['Teks cadangan tidak valid. Farm yang ada tidak berubah.','Invalid backup text. Your current farm is unchanged.'],saveTooLarge:['Cadangan melebihi batas ukuran yang aman.','The backup exceeds the supported size.'],savePreserveFirst:['Cadangan asli belum dapat disimpan. Kosongkan ruang penyimpanan lalu coba lagi.','The original archive could not be saved. Free storage space and retry.'],backupMissing:['Belum ada cadangan sebelumnya untuk dipulihkan.','There is no previous backup to recover.'],upgradeMax:['Fasilitas sudah mencapai tingkat tertinggi.','This facility is at its highest level.'],landMax:['Seluruh perluasan lahan sudah dimiliki.','All land expansions are already owned.'],autoLocked:['Tingkatkan fasilitas untuk membuka perawatan otomatis.','Upgrade this facility to unlock automatic care.'],spoiled:['Hasil lama ini sudah tidak layak jual. Kamu dapat membuangnya.','This legacy produce cannot be sold. You can discard it.'],recoveryUnavailable:['Kit pemulihan tersedia saat benih, hasil, dan koin benar-benar habis.','The recovery kit is available when seeds, produce, and coins are exhausted.']})[error];return pair?L(...pair):L('Tindakan belum tersedia. Periksa stok, kebutuhan, dan kapasitas farm.','Action unavailable. Check supplies, needs, and farm capacity.');}
/** @param {()=>any} operation @param {string} [message] @param {string} [key] */
async function act(operation,message=L('Perubahan tersimpan.','Changes saved.'),key='data'){
 const task=intents.submit(key,async()=>{
  if(disposed)return;
  const result=await (namedQa?operation():withSaveLock(operation));
  if(result?.ok){render();toast(message);}else if(result)toast(explain(result.error));
  return result;
 });
 if(!task){toast(L('Tindakan masih diproses. Tunggu sebentar.','Action pending. Please wait.'));return;}
 busy=true;
 el('world').dataset.saving='true';
 renderSaveStatus();
 try{return await task;}
 catch(error){console.error('Farm action failed',error);toast(explain('saveUnavailable'));return undefined;}
 finally{
  busy=intents.size>0;
  if(!busy)delete el('world').dataset.saving;
  renderSaveStatus();
 }
}
/** @param {string} type @param {any} [args] @param {string} [message] */
async function command(type,args={},message){
 const target=structuredClone(args);
 const effect=type==='batch'?target.task:type.replace(/All$/,'');
 const beds=target.plots??(target.plot!=null?[target.plot]:session.state.plots
  .filter(p=>type==='waterAll'?p.crop&&p.soilWaterMm<35:type==='harvestAll'&&cropReady(p.crop)).map(p=>p.id));
 const result=await act(()=>session.command(type,target),message,JSON.stringify([type,target]));
 if(result?.ok){
  const confirmed=result.events?.find((/** @type {any} */e)=>e.type==='batchResult')?.applied;
  const ids=(confirmed??beds.filter((/** @type {number} */id)=>effect!=='water'||(session.state.plots.find(p=>p.id===id)?.soilWaterMm??0)>=35))
    .map((/** @type {number} */id)=>'bed.'+id);
  world?.respond(effect,ids,target.facility);
  if(effect==='harvest'||type==='collect')stored=false;
  if(effect!=='jump')mixer.cue(type==='village'?target.action:effect);
 }
 return result;
}
function canDeliverFood(){return !disposed&&!session.readOnly&&!dataDialog.open&&document.body.dataset.cozyReady==='true'&&el('loading').hidden;}
/** @param {import('./cozy-domain.js').FoodOrder} order */
function recordFoodArrival(order){
 const current=session.state.foodOrder;
 if(!canDeliverFood()||busy||clockBusy||!sameFoodOrder(current,order)||current?.deliveredTick!==null)return false;
 void command('arriveFood',{order:order.id},L('Pesanan makanan tiba di Pasar farm.','Your meal arrived at the farm market.'));
 return true;
}
/** @param {'carryFood'|'finishFood'} type @param {import('./cozy-domain.js').FoodOrder} order */
function recordMealProgress(type,order){
 const current=session.state.foodOrder;
 const stage=type==='carryFood'?'requested':'carrying';
 if(!canDeliverFood()||busy||clockBusy||!sameFoodOrder(current,order)||current?.pickup!==stage)return;
 const message=type==='carryFood'?L('Pekerja membawa makanan ke rumah.','A worker is bringing the meal home.'):L('Makanan sudah tiba di rumah.','Your meal has arrived at home.');
 void command(type,{order:order.id},message);
}
/** @param {string} kind */const facilityFor=kind=>session.state.facilities.find((/** @type {any} */f)=>f.kind===kind);
const homePlacement=()=>session.state.layout.items.find(p=>p.kind===HOUSE_KIND);
/** @param {string} view @param {boolean} [scroll] */
function go(view,scroll=false){
 villageOpen=false;toolbar.open=false;
 ++assetRequest;
 if(placement)cancelPlacement();
 const target=view===HOUSE_KIND?homePlacement()?.id||view:['barn','coop','goatShelter','pond','market'].includes(view)?facilityFor(view)?.id||view:view;
 if(target!=='overview') setCareOpen(true);
 selected=target;mixer.zone=target;world?.select(target);world?.resize();world?.focus(target);renderCare(false);root.scrollTop=0;
 if(scroll&&matchMedia('(max-width:760px)').matches)carePanel.scrollIntoView({behavior:'instant',block:'start'});
}
/** @param {string} id */function select(id){
 if(id.startsWith('basket.')){
  const row=Number(id.slice(7));
  chosen=session.state.plots.filter(p=>Math.floor(p.id/6)===row).map(p=>p.id);
  const lot=session.state.inventory.find(l=>l.sourceId.startsWith('bed.')&&chosen.includes(Number(l.sourceId.slice(4))));
  if(lot){goodFocus=lot.type;stored=false;}
  go(lot?'market':'garden');return;
 }
 if(id.startsWith('person.')){showVillage(id.slice(7));return;}
 go(id,true);
}
/** Update interface without replacing an already restored camera pose. @param {string} id */
function reflectCameraView(id){villageOpen=false;selected=id;world?.select(id);renderCare(false);root.scrollTop=0;}
/** @param {HTMLElement} host */
function plotPicker(host){const grid=node('div','','plot-grid');grid.setAttribute('aria-label',L('Pilih petak kebun','Choose a garden bed'));for(const plot of session.state.plots){const b=button(String(plot.id+1),()=>select('bed.'+plot.id),'focus-bed-'+plot.id);b.dataset.plot=String(plot.id);b.setAttribute('aria-label',L('Petak ','Bed ')+(plot.id+1)+(plot.crop?' · '+name(plot.crop.type):L(' · kosong',' · empty')));b.classList.toggle('current',selected==='bed.'+plot.id);b.classList.toggle('growing',!!plot.crop);b.classList.toggle('harvest-ready',cropReady(plot.crop));grid.append(b);}host.append(grid);}
/** @param {HTMLElement} host @param {string} label @param {number} ratio @param {string} detail */
function need(host,label,ratio,detail){const line=node('div','','need-label');line.append(node('span',label),node('strong',detail));const meter=node('div','','need-meter'+(ratio<.25?' low':'')),fill=node('span');fill.style.width=Math.min(100,Math.max(0,ratio*100))+'%';meter.append(fill);host.append(line,meter);}
/** @param {HTMLElement} host */
function supplies(host){host.append(node('h3',L('PERSEDIAAN BERSAMA','SHARED SUPPLIES')));stat(host,L('Air kebun & ternak','Garden & livestock water'),fmt(session.state.water,1)+' L');
 if(session.state.facilities.some(f=>f.kind==='pump'&&f.enabled)){
  const forecast=forecastIrrigation(session.state,6);
  stat(host,L('Pompa · 6 jam','Pump · 6 hours'),fmt(forecast.used)+' L');
  stat(host,L('Sisa setelah 6 jam','Left after 6 hours'),fmt(forecast.remaining,1)+' L');
 }
 const actions=node('div','','actions');actions.append(button(L('Isi 120 L · 6 koin','Refill 120 L · 6 coins'),()=>command('refill'), 'refill'));for(const crop of ['lettuce','tomato','corn']){stat(host,L('Benih ','Seeds · ')+name(crop),fmt(session.state.seeds[crop]));actions.append(button(L('Beli ','Buy ')+name(crop)+' · '+COZY_CROPS[crop].seedPrice+L(' koin',' coins'),()=>command('buySeed',{crop}),'seed-'+crop));}host.append(actions);}
/** @param {any} lot */
function quantity(lot){const definition=COZY_GOODS[lot.type];return fmt(lot.quantity/definition.scale,definition.scale>1?2:0)+' '+(definition.scale>1?definition.unit:L(lot.type==='egg'?'butir':'buah',lot.type==='egg'?'eggs':'items'));}
/** @param {HTMLElement} host */
function inventory(host){host.append(node('h3',L('HASIL DI GUDANG','PRODUCE IN STORAGE')));if(!session.state.inventory.length)host.append(node('p',L('Panen dan hasil ternak akan muncul di sini.','Harvests and livestock produce will appear here.')));for(const lot of session.state.inventory){const row=node('div','','stock-row'),quote=quoteLot(session.state,lot.id),saleable=lot.value3000>0&&lot.quality>0;row.append(node('span',name(lot.type)+' · '+quantity(lot)+' · '+L('mutu ','quality ')+fmt(lot.quality*100)+'%'),button(saleable?L('Jual · ','Sell · ')+((quote?.price||0)>0?(quote?.price||0):fmt(lot.value3000/3000,3)+L(' kredit',' credit')):L('Buang','Discard'),()=>command(saleable?'sell':'discard',saleable?{lot:lot.id,quote}:{lot:lot.id}),'sell-'+lot.id));host.append(row);}if(session.state.inventory.some((/** @type {any} */l)=>l.value3000>0&&l.quality>0))host.append(button(L('Jual semua hasil layak','Sell all saleable produce'),()=>command('sellAll'), 'sell-all'));}
/** @param {HTMLElement} host */
function business(host){const state=session.state,summary=node('div','','business-summary');for(const [label,value]of [[L('PENDAPATAN','INCOME'),state.stats.income],[L('BIAYA','EXPENSE'),state.stats.expense],[L('SELISIH','NET'),state.stats.income-state.stats.expense]]){const cell=node('div');cell.append(node('span',String(label)),node('strong',fmt(Number(value))));summary.append(cell);}host.append(summary);}
/** @param {HTMLElement} host */
function orders(host){host.append(node('h3',L('PESANAN TETANGGA','NEIGHBORHOOD ORDERS')));const active=session.state.orders.filter((/** @type {any} */o)=>!o.completed);for(const order of active){const card=node('section','','order-card');card.append(node('h4',L('Pesanan ','Order ')+(session.state.orders.indexOf(order)+1)));let enough=true;for(const [kind,needed]of Object.entries(order.needs)){const have=session.state.inventory.filter((/** @type {any} */l)=>l.type===kind&&l.quality>0).reduce((/** @type {number} */n,/** @type {any} */l)=>n+l.quantity,0),def=COZY_GOODS[kind];if(have<Number(needed))enough=false;card.append(node('p',name(kind)+' · '+fmt(have/def.scale,2)+' / '+fmt(Number(needed)/def.scale,2)+(def.scale>1?' '+def.unit:'')));}card.append(node('p',L('Harga hasil + bonus ','Produce value + bonus ')+order.bonus+L(' koin',' coins')));const action=button(L('Kirim pesanan','Deliver order'),()=>command('order',{order:order.id},L('Pesanan terkirim. Bonus diterima.','Order delivered. Bonus received.')),'order-'+order.id,'primary');action.disabled=!enough;card.append(action);host.append(card);}if(!active.length)host.append(button(L('Cari pesanan baru','Find new orders'),()=>command('refreshOrders'),'refresh-orders'));}
function tutorial(){const state=session.state;const box=node('div','','farm-tutorial');let title=L('Awali dengan sesuatu yang tumbuh.','Start with something that grows.'),help=L('Pilih bed, tanam selada, lalu siram. Waktu farm bergerak saat kamu menekan Jalan atau +6 jam.','Choose a bed, plant lettuce, then water it. Farm time moves when you press Play or +6 hours.');if(state.plots.some((/** @type {any} */p)=>p.crop)){title=L('Beri waktu untuk tumbuh.','Give it time to grow.');help=L('Jaga tanah lembap lalu majukan waktu. Selada siap sekitar 18 jam farm dengan air cukup.','Keep the soil moist and advance time. Lettuce takes about 18 farm hours with enough water.');}if(state.plots.some((/** @type {any} */p)=>cropReady(p.crop))){title=L('Panen sudah menunggu.','Your harvest is ready.');help=L('Pilih Kebun lalu Panen yang siap. Simpan hasil untuk pesanan atau jual di market.','Choose Garden, then Harvest ready crops. Keep produce for orders or sell it at the market.');}if(state.inventory.length){title=L('Hasilmu punya tujuan.','Put your produce to work.');help=L('Jual di market atau simpan untuk pesanan dengan bonus. Pendapatan membantu perluasan farm.','Sell at the market or save it for orders with a bonus. Income helps expand your farm.');}if(state.stats.orders>0&&!state.inventory.length&&!state.plots.some((/** @type {any} */p)=>p.crop)){title=L('Saatnya memperluas cerita.','Time to grow your story.');help=L('Tata lahan, tambah fasilitas, dan tingkatkan perawatan otomatis. Kandang pertama tiap jenis mendapat kit awal sekali.','Arrange the land, add facilities, and upgrade automatic care. The first facility of each type gets a starter kit once.');}box.append(node('strong',title),node('p',help));return box;}
/** @param {string} kind */
async function startArea(kind){if(!await prepareModels(kind))return;const result=await command('start',{kind},L('Area dibuka. Kit awal sudah tersedia.','Area opened. Your starter kit is ready.'));if(result?.ok)go(result.id||kind);}
function overview(){
 guideSwitch(root);
 const state=session.state,ownedBounds=COZY_LAND_BOUNDS[state.land.level];
 root.append(node('h2',L('Farm yang tumbuh bersamamu.','A farm that grows with you.')),tutorial());
 stat(root,L('Lahan milikmu','Your land'),(ownedBounds.maxX*2)+' × '+(ownedBounds.maxZ*2)+' m');
 root.append(node('p',L('Penanda kayu di sudut menunjukkan batas lahan. Buka Tata lahan untuk memperluasnya.','Timber corner markers show your land boundary. Open Arrange to expand it.'),'keyboard-help'));
 const list=node('div','','area-list'),houseLevel=state.house?.level??0;
 for(const kind of [HOUSE_KIND,'garden','coop','goatShelter','barn','pond','market']){
  let detail=L('Kit awal tersedia · mulai gratis','Starter kit available · start for free');
  if(kind===HOUSE_KIND){
   detail=houseLevel?L('Tingkat ','Level ')+houseLevel+' / '+HOUSE_LEVELS.length+' · '+L(...HOUSE_LEVELS[houseLevel-1].label):L('Bangun dari hasil penjualan','Build with sales proceeds');
  }else if(kind==='garden'){
   const planted=state.plots.filter(p=>p.crop).length;
   detail=planted+L(' bed terisi · ',' planted · ')+state.plots.length+' bed';
  }else if(kind==='market'){
   detail=L('Hasil, pesanan, dan catatan usaha','Produce, orders, and your business');
  }else if(facilityFor(kind)){
   const count=state.facilities.filter(f=>f.kind===kind).flatMap(f=>f.animals).reduce((n,a)=>n+a.count,0);
   detail=count+L(' hewan · lihat kebutuhan',' animals · see needs');
  }
  const card=button('',()=>go(kind),'focus-'+kind,'area-card'),copy=node('div');
  copy.append(node('strong',kind==='garden'?L('Kebun sayur','Vegetable garden'):name(kind)),node('small',detail));
  card.append(copy,node('span','↗'));
  list.append(card);
 }
 root.append(list);
 business(root);
 const actions=node('div','','actions');
 actions.append(button(L('Tata lahan','Arrange farm'),openBuild,'open-build'),button(L('Pesanan & hasil','Orders & produce'),()=>go('market'),'focus-orders'));
 root.append(actions);
 if(state.coins<4&&!state.inventory.length&&!state.plots.some(p=>p.crop))root.append(button(L('Kit pemulihan benih','Seed recovery kit'),()=>command('recovery'),'recovery'));
}

function housePanel(){
 const state=session.state,level=state.house?.level??0;
 const current=HOUSE_LEVELS[level-1],next=HOUSE_LEVELS[level],balance=houseSalesCoins(state);
 const home=homePlacement();
 root.append(node('h2',current?L(...current.label):L('Lahan rumah','Home plot')));
 root.append(node('div',L('Hasil jual ','Sales ')+fmt(balance)+' · '+L('Saldo ','Balance ')+fmt(state.coins),'home-balance'));
 stat(root,L('Tingkat rumah','House level'),level+' / '+HOUSE_LEVELS.length);
 const actions=node('div','','actions');
 if(next){
  const heading=root.querySelector('.home-balance');
  stat(root,L('Lahan semua tingkat','Full plot'),COZY_BUILD_CATALOG.house.width+' × '+COZY_BUILD_CATALOG.house.depth+' m');
  heading?.after(actions);
  stat(root,L('Model berikutnya','Next model'),L(...next.label));
  if(!current)root.append(node('p',L('Pilih lahan yang cukup untuk semua tahap rumah. Jarak lahan rumah ke kandang minimal ','Choose a plot with space for every house level. Keep the plot at least ')+HOUSE_CLEARANCE+L(' m.',' m from livestock buildings.')));
  const canAfford=balance>=next.price;
  const cost=' · '+fmt(next.price)+L(' koin',' coins');
  const purchase=level
   ?button(L('Upgrade ke tingkat ','Upgrade to level ')+(level+1)+cost,()=>command('upgradeHouse',{level},L('Rumah berhasil ditingkatkan.','Your house has been upgraded.')),'upgrade-house','primary wide')
   :button(L('Bangun rumah kecil','Build the cottage')+cost,()=>beginBuild(HOUSE_KIND),'build-house','primary wide');
  purchase.disabled=!canAfford;
  actions.append(purchase);
  if(!canAfford){
   root.append(node('p',L('Butuh ','Earn ')+fmt(next.price-balance)+L(' koin lagi dari penjualan hasil farm.',' more coins by selling farm produce.'),'notice'));
   actions.append(button(L('Jual hasil di pasar','Sell at the market'),()=>go('market'),'focus-market-from-house'));
  }
 }else root.append(node('p',L('Rumah sudah mencapai tingkat tertinggi.','Your house has reached its highest level.')));
 if(home)actions.append(button(L('Pindahkan rumah','Move house'),()=>beginMove(home.id),'move-house'));
 if(!actions.parentElement)root.append(actions);
 if(home)foodDeliveryPanel(false);
}

/** @param {boolean} atMarket */
function foodDeliveryPanel(atMarket){
 const state=session.state,order=state.foodOrder;
 if(atMarket&&order?.marketId!==selected.replace(/^inside:/,''))return;
 const section=node('section','','food-delivery');
 section.append(node('h3',atMarket?L('Pesanan makanan','Meal delivery'):L('Pesan makanan online','Order food online')));
 if(order){
  const arrived=order.deliveredTick!==null;
  let status=arrived?L('Siap diambil di Pasar farm.','Ready for pickup at the farm market.'):L('Menunggu kurir tiba di Pasar farm.','Waiting for the courier at the farm market.');
  if(order.pickup==='requested')status=L('Pekerja menuju pasar untuk mengambil makanan.','A worker is heading to the market to pick up the meal.');
  if(order.pickup==='carrying')status=L('Pekerja membawa makanan ke rumah.','A worker is bringing the meal home.');
  stat(section,L('Pesanan','Order'),L(...COZY_FOOD_MENU[order.meal].label));
  const tracker=node('p',status);
  tracker.setAttribute('role','status');
  section.append(tracker);
  if(atMarket&&arrived&&!order.pickup)section.append(button(L('Ambil pesanan','Collect meal'),()=>command('collectFood',{order:order.id,market:order.marketId},L('Pekerja berangkat mengambil pesanan.','A worker is going to pick up your meal.')),'collect-food','primary'));
  if(atMarket&&order.pickup==='carrying')section.append(button(L('Lihat rumah','View home'),()=>go(HOUSE_KIND),'focus-food-home'));
  if(!atMarket&&order.pickup!=='carrying')section.append(button(L('Lihat Pasar farm','View farm market'),()=>go(order.marketId),'focus-food-market'));
 }else if(!state.layout.items.some(item=>item.kind==='market')){
  section.append(node('p',explain('foodMarketMissing')));
 }else{
  const choices=node('div','','food-options');
  const available=state.coins+Math.floor(state.progression.credit3000/3000);
  for(const [meal,food]of Object.entries(COZY_FOOD_MENU)){
   const buy=button('',()=>command('orderFood',{meal},L('Pesanan makanan dibuat.','Meal order placed.')),'order-food-'+meal);
   buy.append(node('strong',L(...food.label)),node('span',fmt(food.price)+L(' koin',' coins')));
   buy.disabled=available<food.price;
   choices.append(buy);
  }
  section.append(choices);
 }
 root.append(section);
}
/** @param {any} plot */
function bedPanel(plot){root.append(node('h2',L('Petak ','Bed ')+(plot.id+1)),node('p',plot.crop?name(plot.crop.type)+L(' tumbuh di lahanmu.',' is growing in your garden.'):L('Tanah siap ditanami. Pilih benih dari persediaanmu.','Ready to plant. Choose a seed from your supplies.')));need(root,L('Kelembapan tanah','Soil moisture'),plot.soilWaterMm/50,fmt(plot.soilWaterMm/50*100)+'%');if(plot.crop)need(root,L('Pertumbuhan','Growth'),plot.crop.progress,fmt(growthPercent(plot.crop))+'%');const actions=node('div','','actions');if(!plot.crop)for(const crop of ['lettuce','tomato','corn']){const stock=session.state.seeds[crop];actions.append(button(stock?L('Tanam ','Plant ')+name(crop)+L(' · stok ',' · stock ')+stock:L('Beli benih ','Buy seeds · ')+name(crop)+' · '+COZY_CROPS[crop].seedPrice+L(' koin',' coins'),()=>command(stock?'plant':'buySeed',stock?{plot:plot.id,crop}:{crop}),stock?'plant-'+crop:'seed-'+crop,stock&&crop==='lettuce'?'primary':''));}const water=button(L('Siram petak','Water bed'),()=>command('water',{plot:plot.id}),'water');water.disabled=plot.soilWaterMm>=45;if(plot.crop&&!cropReady(plot.crop)&&!water.disabled)water.classList.add('primary');actions.append(water);if(plot.crop){const harvest=button(L('Panen','Harvest'),()=>command('harvest',{plot:plot.id},L('Panen masuk gudang.','Harvest added to storage.')),'harvest',cropReady(plot.crop)?'primary':'');harvest.disabled=!cropReady(plot.crop);actions.append(harvest);}actions.append(button(L('Pindahkan petak','Move bed'),()=>beginMove('bed.'+plot.id),'move-bed'),button(L('Semua petak','All beds'),()=>go('garden'),'focus-garden'));root.append(actions);plotPicker(root);supplies(root);}
// Session-only bed selection. Never persist a choice or a forecast as a farm mutation.
const routineKey='myfarmtwin.bu-sari.v1';
let guiding=true,seed='lettuce',chosen=[0,1],goodFocus='lettuce',stored=false;
try{guiding=localStorage.getItem(routineKey)!=='skip';}catch{/* Optional. */}
/** @param {boolean} active */
function guideMode(active){
 guiding=active;
 try{localStorage.setItem(routineKey,active?'on':'skip');}catch{/* Optional. */}
 if(active){chosen=[0,1];seed='lettuce';stored=false;go('garden');}
 else renderCare(false);
}
/** @param {HTMLElement} host */
function guideSwitch(host){
 host.append(button(guiding?L('Lewati','Skip'):L('Ulangi petunjuk','Replay tips'),()=>guideMode(!guiding),'tips','quiet'));
}
/** @param {string} type */
function pickGood(type){
 goodFocus=type;stored=false;renderCare(false);root.scrollTop=0;
}
/** @param {HTMLElement} host @param {boolean} [market] */
function basket(host,market=false){
 const s=session.state,types=Array.from(new Set(s.inventory.filter(l=>l.quality>0).map(l=>l.type)));
 const type=types.includes(goodFocus)?goodFocus:types[0];
 if(!type||stored&&!market)return false;
 const q=basketQuote(s,type),units=COZY_GOODS[type].scale;
 const card=node('section','','field-card basket');
 const title=node('div','','field-title');
 title.append(node('h2',name(type)+' × '+fmt(q.amount/units,3)),node('span',L('Gudang','Storage')));
 card.append(title);
 const ready=s.orders.filter(o=>!o.completed&&o.needs[type]&&Object.entries(o.needs).every(([k,n])=>basketQuote(s,k).amount>=n));
 if(ready.length){
  const o=ready[0],preview=dispatchCozy(s,{type:'order',order:o.id});
  const n=o.needs[type],after=(q.amount-n)/units;
  const buyer=o.id.startsWith('cozy.vegetables')?'Bu Sari':L('Tetangga','Neighbor');
  if(preview.ok){
   const total=preview.state.coins-s.coins;
   const goods=Object.entries(o.needs).map(([k,n])=>fmt(n/COZY_GOODS[k].scale,3)+' '+name(k)).join(' + ');
   card.append(node('p',buyer+' · '+goods+' · '+(total-o.bonus)+L(' + bonus ',' + bonus ')+o.bonus+' · '+L('sisa ','left ')+fmt(after,3)+' '+name(type)));
   card.append(button(L('Kirim ke ','Deliver to ')+buyer+' · +'+total,()=>command('order',{order:o.id,expected:s.revision},L('Pesanan terkirim.','Order delivered.')),'send-ready','primary wide'));
  }
 }
 const row=node('div','','field-row');
 row.append(button(L('Jual langsung','Sell now')+' · +'+q.price,()=>command('basket',{good:type,expected:q.expected},L('Terjual · +','Sold · +')+q.price),'sell-basket',ready.length?'':'primary'),
 button(L('Simpan','Keep'),()=>{stored=true;if(market)go('garden');else renderCare(false);},'store-basket'));
 card.append(row);
 if(types.length>1){
  const picker=node('div','','field-row');
  for(const kind of types.filter(k=>k!==type))picker.append(button(name(kind),()=>pickGood(kind),'select-good-'+kind));
  card.append(picker);
 }
 host.append(card);return true;
}
function housingShortcut(){
 const s=session.state,funds=houseSalesCoins(s);
 if(s.house?.level||!funds)return;
 const missing=Math.max(0,HOUSE_LEVELS[0].price-funds);
 root.append(button(L('Rumah · hasil jual ','Home · sales ')+fmt(funds)+' / 50'+(missing?L(' · kurang ',' · short ')+missing:L(' · Pilih lahan',' · Pick site')),()=>go('house'),'home-progress',missing?'wide':'primary wide'));
}
function jumpPreview(){
 running=false;session.resetClock();render();
 const s=session.state,forecast=nextHarvest(s),d=dialog('choice-dialog'),box=el('choice-body');
 const reasons=/** @type {Record<string,string>} */({
  soil:L('Tanah mengering. Siram petak lebih dulu.','Dry soil. Water the beds first.'),
  feed:L('Pakan perlu diisi.','Refill animal feed.'),water:L('Air minum perlu diisi.','Refill drinking water.'),
  clean:L('Bersihkan kandang atau kolam.','Clean the pens or ponds.'),air:L('Periksa aerator.','Check the aerator.'),
  harvest:L('Panen pertama siap.','First harvest ready.'),empty:L('Belum ada tanaman di petak.','No crops in the beds.'),
  limit:L('Belum siap dalam 72 jam.','No harvest within 72h.')});
 const {tick,hours,ready,expected,reason}=forecast;
 box.replaceChildren(node('h2',L('Ke panen berikutnya','Next harvest')),node('p',reasons[reason]),
  node('p',L('Hari ','Day ')+(1+Math.floor(tick/24))+' · '+String(tick%24).padStart(2,'0')+':00 · '+fmt(forecast.water,1)+' L · '+ready.length+L(' petak siap',ready.length===1?' ready bed':' ready beds')));
 if(hours>0&&reason!=='limit')box.append(button(L('Majukan ','Advance ')+hours+L(' jam',hours===1?' hour':' hours'),async()=>{
  d.close();const result=await command('jump',{hours,expected},reasons[reason]);
  if(result?.ok){if(ready.length)chosen=ready;go('garden');}
 },'jump-confirm','primary wide'));
 if(!['soil','empty','limit','harvest'].includes(reason))box.append(button(L('Lihat ternak','View animals'),()=>{d.close();livestockMenu();},'check-animals'));
 box.append(button(L('Batal · waktu manual','Cancel · manual time'),()=>d.close(),'jump-cancel'));
 d.showModal();
}
function groupBeds(){
 const s=session.state;
 chosen=chosen.filter(id=>s.plots.some(p=>p.id===id));
 if(!chosen.length)chosen=[s.plots[0].id];
 const targets=chosen.map(id=>s.plots.find(p=>p.id===id)).filter(p=>!!p);
 const ready=targets.some(p=>cropReady(p.crop));
 const thirsty=targets.some(p=>p.crop&&!cropReady(p.crop)&&p.soilWaterMm<35&&p.lastWaterTick<p.crop.plantedTick);
 const task=ready?'harvest':thirsty?'water':targets.every(p=>!p.crop)?'plant':'jump';
 const card=node('section','','field-card');
 const title=node('div','','field-title');
 title.append(node('h2',guiding?L('Bu Sari · kebun pertama','Bu Sari · first garden'):L('Kelompok petak','Bed group')));
 guideSwitch(title);card.append(title);
 const ids=chosen.map(id=>id+1).join(', ');
 const labels=/** @type {Record<string,string>} */({plant:L('Tanam ','Plant ')+name(seed),water:L('Siram','Water'),harvest:L('Panen','Harvest')});
 /** @param {string} action @param {HTMLElement} host @param {boolean} primary */
 function actionButton(action,host,primary){
  const q=quoteBeds(s,action,chosen,seed);
  if(!q.applied.length&&!primary)return;
  if(!q.applied.length&&action==='plant'&&!s.seeds[seed]){
   const crop=seed,price=COZY_CROPS[crop].seedPrice;
   host.append(node('p',name(crop)+L(' · benih habis. Pilih benih lain atau beli satu.',' · out of seeds. Choose another or buy one.')),
    button(L('Beli 1 benih ','Buy 1 seed · ')+name(crop)+' · '+price+L(' koin',' coins'),()=>command('buySeed',{crop}),'restock-bed','primary wide'));
   return;
  }
  const help=action==='water'?fmt(q.water,1)+' L · '+L('sisa ','left ')+fmt(q.waterLeft,1)+' L':
   action==='plant'?q.seeds+L(' benih · sisa ',q.seeds===1?' seed · left ':' seeds · left ')+q.seedLeft+' · 0 '+L('koin','coins'):'+'+q.harvest+L(' hasil',' produce');
  const plots=chosen.slice(),crop=seed,expected=s.revision;
  const resultLabel=labels[action]+' · '+q.applied.length+'/'+chosen.length+' · '+help;
  const b=button(primary?resultLabel:labels[action]+' · '+q.applied.length,async()=>{
   const first=targets.find(p=>q.applied.includes(p.id))?.crop?.type;
   const result=await command('batch',{task:action,plots,crop,expected},resultLabel);
   if(result?.ok){
    if(action==='harvest'&&first){stored=false;goodFocus=first;}
    renderCare(false);root.scrollTop=0;
    root.querySelector(/** @type {'button'} */('button.primary'))?.focus({preventScroll:true});
   }
  },'batch-'+action,primary?'primary wide':'');
  b.disabled=!q.applied.length;
  if(!primary)b.title=help;
  if(primary){
   host.append(node('p',L('Petak ','Beds ')+ids+' · '+(action==='plant'?COZY_CROPS[seed].hours+L(' jam','h'):help)));
   if(q.rejected.length)host.append(node('p',L('Dilewati ','Skipped ')+[...new Set(q.rejected.map(it=>it.error))].map(code=>q.rejected.filter(it=>it.error===code).map(it=>it.plot+1).join(', ')+' · '+explain(code)).join(' / '),'notice'));
  }
  host.append(b);
 }
 if(task==='jump'){
  card.append(node('p',L('Petak ','Beds ')+ids+' · '+L('Periksa waktu dan kebutuhan sebelum maju.','Preview time and needs before advancing.')),
   button(L('Ke panen berikutnya','Next harvest'),jumpPreview,'next-harvest','primary wide'));
 }else actionButton(task,card,true);
 const edit=button(L('Pilih petak & benih','Choose beds & seeds'),()=>editBeds(),'edit-beds','wide');
 card.append(edit);
 root.append(card);
 const more=node('div','','field-row');
 for(const action of ['plant','water','harvest'])if(action!==task)actionButton(action,more,false);
 if(task!=='jump'&&s.plots.some(p=>p.crop))more.append(button(L('Ke panen berikutnya','Next harvest'),jumpPreview,'next-harvest'));
 if(more.childElementCount)root.append(more);
}
function editBeds(){
 const d=dialog('choice-dialog'),box=el('choice-body'),s=session.state;
 let local=[...chosen],crop=seed;
 /** @param {string} action */
 function restoreChoice(action){box.querySelector(/** @type {'button'} */('[data-action="'+action+'"]'))?.focus({preventScroll:true});}
 const paint=()=>{
  box.replaceChildren(node('h2',L('Pilih petak & benih','Choose beds & seeds')));
  const line=node('div','','field-row'),grid=node('div','','plot-grid');
  for(const kind of Object.keys(COZY_CROPS)){
   const choice=button(name(kind)+' · '+s.seeds[kind],()=>{crop=kind;paint();restoreChoice('pick-'+kind);},'pick-'+kind);
   choice.setAttribute('aria-pressed',String(crop===kind));line.append(choice);
  }
  const count=node('div','','field-row');
  for(const n of [1,2,3,s.plots.length])count.append(button(L('Awal ','First ')+n,()=>{local=s.plots.slice(0,n).map(p=>p.id);paint();restoreChoice('size-'+n);},'size-'+n));
  for(const plot of s.plots){
   const id=plot.id,b=button(String(id+1)+(cropReady(plot.crop)?' ✓':plot.crop?' •':''),()=>{
    local=local.includes(id)?local.filter(v=>v!==id):[...local,id];paint();
    box.querySelector(/** @type {'button'} */('[data-action="choose-'+id+'"]'))?.focus({preventScroll:true});
   },'choose-'+id);
   b.setAttribute('aria-pressed',String(local.includes(id)));
   b.setAttribute('aria-label',L('Petak ','Bed ')+(id+1)+' · '+(plot.crop?name(plot.crop.type)+' '+growthPercent(plot.crop)+'%':L('kosong','empty')));
   grid.append(b);
  }
  const apply=button(L('Pakai pilihan','Apply selection')+' · '+local.length,()=>{chosen=local;seed=crop;stored=true;d.close();go('garden');},'apply-beds','primary wide');
  apply.disabled=!local.length;
  box.append(line,count,grid,apply,button(L('Batal','Cancel'),()=>d.close(),'cancel-beds'));
 };
 paint();d.showModal();
}
function livestockMenu(){
 const d=dialog('choice-dialog'),box=el('choice-body');
 box.replaceChildren(node('h2',L('Ternak & kolam','Animals & ponds')));
 for(const [kind,icon] of [['coop','🐓'],['barn','🐄'],['goatShelter','🐐'],['pond','🐟']]){
  const found=facilityFor(kind);
  box.append(button(icon+'  '+name(kind)+(found?'':L(' · kit gratis',' · free kit')),()=>{d.close();go(kind);},'animal-'+kind,'wide'));
 }
 d.showModal();
}
function minimap(){
 const d=dialog('choice-dialog'),box=el('choice-body'),s=session.state;
 box.replaceChildren(node('h2',L('Peta kebun','Farm map')));
 const chart=node('div','','plot-map'),list=node('div','','field-row');
 for(const p of s.layout.items){
  const label=p.kind==='bed'?String(Number(p.id.slice(4))+1):name(p.kind);
  const choose=()=>{d.close();go(p.id);};
  const marker=button(p.kind==='bed'?label:label.charAt(0),choose,'map-'+p.id);
  marker.title=label;marker.setAttribute('aria-label',(p.kind==='bed'?L('Petak ','Bed '):'')+label);
  marker.style.left=(50+p.x/84*100)+'%';marker.style.top=(50+p.z/64*100)+'%';chart.append(marker);
  if(p.kind!=='bed')list.append(button(label,choose,'marker-'+p.id));
 }
 box.append(chart,button(L('Semua petak','All beds'),()=>{d.close();editBeds();},'map-beds'),list);
 d.showModal();
}
function gardenPanel(){
 basket(root);housingShortcut();groupBeds();
 const state=session.state;
 const ready=state.plots.filter(p=>cropReady(p.crop)).length;
 const thirsty=state.plots.filter(p=>p.crop&&!cropReady(p.crop)&&p.soilWaterMm<35);
 const empty=state.plots.find(p=>!p.crop);
 root.append(node('h2',L('Kebun sayur','Vegetable garden')),node('p',L('Selada 18 jam · tomat 30 jam · jagung 42 jam. Tanaman kering tumbuh lebih lambat.','Lettuce 18h · tomatoes 30h · corn 42h. Dry soil slows growth.')));
 const actions=node('div','','actions');
 if(ready)actions.append(button(L('Panen '+ready+' petak','Harvest '+ready+' beds'),()=>command('harvestAll'),'harvest-all','primary'));
 if(thirsty.length)actions.append(button(L('Siram yang perlu','Water thirsty crops'),()=>command('waterAll'),'water-all',ready?'':'primary'));
 if(empty)actions.append(button(L('Pilih petak '+(empty.id+1),'Choose bed '+(empty.id+1)),()=>select('bed.'+empty.id),'next-bed',ready||thirsty.length?'':'primary'));
 root.append(actions);
 plotPicker(root);
 const more=node('div','','actions');
 more.append(button(L('Tambah petak · 18 koin','Add bed · 18 coins'),()=>beginBuild('bed'),'build-bed'),button(L('Bangun pompa · 80 koin','Build pump · 80 coins'),()=>beginBuild('pump'),'build-pump'));
 root.append(more);supplies(root);
}
/** @param {string} kind */
function unstarted(kind){root.append(node('h2',name(kind)),node('p',L('Buka area ini untuk menerima fasilitas pertama, hewan, dan persediaan awal. Setelah itu kamu bisa menata atau menambah fasilitas sendiri.','Open this area to receive your first facility, animals, and starter supplies. Then arrange it or build more facilities.')),button(L('Mulai gratis','Start for free'),()=>startArea(kind),'start-'+kind,'primary'));}
/** @param {any} f */
function facilityPanel(f){const state=session.state,capacity=facilityCapacity(f),same=state.facilities.filter((/** @type {any} */x)=>x.kind===f.kind);root.append(node('h2',name(f.kind)),node('p',L('Rawat kebutuhan sederhana. Waktu berjalan hanya saat farm aktif; hewan tetap aman ketika kamu pergi.','Care for simple needs. Time moves while your farm is active; your animals stay safe while you are away.')));if(same.length>1){const label=node('label',L('Pilih fasilitas','Choose facility'),'sr'),select=document.createElement('select');select.className='facility-select';select.setAttribute('aria-label',L('Pilih fasilitas','Choose facility'));for(const facility of same){const option=document.createElement('option');option.value=facility.id;option.textContent=name(f.kind)+' · '+facility.id;select.append(option);}select.value=f.id;select.addEventListener('change',()=>go(select.value));root.append(label,select);}
 const count=f.animals.reduce((/** @type {number} */n,/** @type {any} */a)=>n+a.count,0);stat(root,L('Penghuni / kapasitas','Animals / capacity'),count+' / '+capacity.animals);stat(root,L('Tingkat fasilitas','Facility level'),String(f.level+1));need(root,L('Pakan di tempat makan','Feed in feeder'),f.feedG/capacity.feedG,fmt(f.feedG/1000,2)+' kg');if(f.kind!=='pond')need(root,L('Air di tempat minum','Water in drinker'),f.waterMl/capacity.waterMl,fmt(f.waterMl/1000,1)+' L');need(root,L('Kebersihan','Cleanliness'),f.cleanliness/100,fmt(f.cleanliness)+'%');stat(root,L('Stok pakan','Stored feed'),fmt(f.feedStockG/1000,2)+' kg');stat(root,L('Air cadangan fasilitas','Facility water reserve'),fmt(f.waterStockMl/1000,1)+' L');if(f.kind==='goatShelter'&&f.foragePlots>0)stat(root,L('Hijauan paddock','Paddock forage'),fmt(f.forageG/1000,2)+' kg · '+f.foragePlots+L(' petak',' paddocks'));
 const actions=node('div','','actions');actions.append(button(L('Isi pakan','Fill feeder'),()=>command('feed',{facility:f.id}),'feed-'+f.id));actions.append(button(f.kind==='pond'?L('Ganti air 200 L','Exchange 200 L water'):L('Isi air','Fill drinker'),()=>command('waterFacility',{facility:f.id}),'water-'+f.id));actions.append(button(L('Bersihkan gratis','Clean for free'),()=>command('clean',{facility:f.id}),'clean-'+f.id));const packageInfo=COZY_SUPPLIES[f.kind];actions.append(button(L('Beli pakan ','Buy feed ')+fmt(packageInfo.feed/1000,1)+' kg · '+packageInfo.price,()=>command('buyFeed',{facility:f.id}),'buy-feed-'+f.id));if(f.kind==='pond')actions.append(button(f.enabled?L('Matikan aerator','Turn aerator off'):L('Nyalakan aerator','Turn aerator on'),()=>command('toggleAerator',{facility:f.id}),'aerator-'+f.id));
 if(f.kind!=='goatShelter'){const amount=f.kind==='coop'?f.pending:f.kind==='barn'?f.animals.reduce((/** @type {number} */n,/** @type {any} */a)=>n+a.ready,0)/1000:f.animals.filter((/** @type {any} */a)=>a.massG>=500).reduce((/** @type {number} */n,/** @type {any} */a)=>n+a.count*a.massG/1000,0),unit=f.kind==='coop'?L(' butir',' eggs'):f.kind==='barn'?' L':' kg';stat(root,L('Siap dikumpulkan','Ready to collect'),fmt(amount,2)+unit);const collect=button(f.kind==='coop'?L('Ambil telur','Collect eggs'):f.kind==='barn'?L('Perah susu','Milk cows'):L('Panen ikan matang','Harvest mature fish'),()=>command('collect',{facility:f.id}),'collect-'+f.id,'primary');collect.disabled=amount<=0;actions.append(collect);}
 const buy=button(L('Tambah hewan · ','Add animals · ')+COZY_COSTS.animal[/** @type {keyof typeof COZY_COSTS.animal} */(f.kind)],()=>command('buyAnimal',{facility:f.id}),'buy-animal-'+f.id);buy.disabled=count>=capacity.animals;actions.append(buy);root.append(actions);
 const animals=node('div','','herd-list');for(const animal of f.animals){const row=node('div','','animal-row'),info=node('div');info.append(node('span',name(animal.species)+(animal.count>1?' × '+animal.count:'')),node('small',L('Kondisi ','Condition ')+fmt(animal.condition*100)+'%'+(['goat','fish'].includes(animal.species)?L(' · tumbuh ',' · grown ')+fmt(animal.growth*100)+'%':'')));row.append(info,button(L('Lihat','View'),()=>select(animal.id),'focus-'+animal.id));if(animal.species==='goat'){const quote=quoteAnimal(state,f.id,animal.id);row.append(button(L('Jual · ','Sell · ')+(quote?.price||0),()=>command('sellAnimal',{facility:f.id,animal:animal.id,quote}),'sell-animal-'+animal.id));}animals.append(row);}root.append(animals);const extras=node('div','','actions');if(f.kind!=='pond')extras.append(button(selected==='inside:'+f.id?L('Lihat luar','View exterior'):L('Lihat interior','View interior'),()=>go(selected==='inside:'+f.id?f.id:'inside:'+f.id),'interior-'+f.id));extras.append(button(L('Pindahkan','Move'),()=>beginMove(f.id),'move-'+f.id),button(L('Upgrade · ','Upgrade · ')+(50*(f.level+1)),()=>command('upgrade',{facility:f.id}),'upgrade-'+f.id));const auto=button(f.auto?L('Otomatis: hidup','Automatic care: on'):L('Otomatis: mati','Automatic care: off'),()=>command('toggleAuto',{facility:f.id}),'auto-'+f.id);auto.disabled=!capacity.autoAvailable;extras.append(auto);root.append(extras);if(!capacity.autoAvailable)root.append(node('p',L('Upgrade membuka isi pakan dan air otomatis dari stok milikmu.','Upgrade unlocks automatic feed and water from your existing supplies.'),'notice'));}
/** @param {string} action @param {string} [id] @param {string} [choice] @param {number} [quantity] */
function operate(action,id,choice,quantity){
 const expected=session.state.revision;
 return command('village',{action,expected,...(id?{id}:{}),...(choice===undefined?{}:{choice}),...(quantity?{quantity}:{})},
  action==='take'?L('Hasil masuk gudang.','Added to storage.'):action==='trade'||action==='festival'?L('Pesanan dibayar.','Order paid.'):undefined);
}
/** @param {string} kind */
function focusKind(kind){
 if(kind==='garden'){go('garden');return;}
 const it=session.state.layout.items.find(p=>p.kind===kind);
 if(it)go(it.id);
 else if(isVillageKind(kind))beginBuild(kind);
 else go(kind);
}
/** @param {string} kind */
function jumpToSite(kind){
 const owned=session.state.layout.items.find(p=>p.kind===kind);
 const price=buildPrice(session.state,kind);
 return button((owned?L('Buka ','Open '):L('Bangun ','Build '))+name(kind)+(owned?'':' · '+fmt(price)),()=>focusKind(kind),'access-'+kind);
}
let villageOpen=false,person='';
/** @param {string} [who] */
function showVillage(who=''){
 if(placement)cancelPlacement();
 toolbar.open=false;
 villageOpen=true;person=who;
 setCareOpen(true);renderCare(false);root.scrollTop=0;
}
/** @param {string} who @param {string} [text] */
function portrait(who,text=''){
 const customer=neighbors[who],box=node('div','','portrait');
 const face=node('span',({sari:'👩🏽‍🍳',rini:'👩🏽‍🌾',danu:'👨🏽‍🌾',tono:'👨🏽‍🌾',chief:'👨🏽‍💼'})[/** @type {'sari'} */(who)]);
 face.style.backgroundColor=customer.color;face.setAttribute('aria-hidden','true');
 box.append(face,node('strong',customer.name),node('span',text));return box;
}
function villagePanel(){
 const s=session.state,v=s.village,order=specialist(s),today=calendar(s.tick),f=today.fair;
 const who=people.includes(person)?person:order.person,guest=neighbors[who];
 const known=v?.friends[who]??0;
 const card=node('section','','field-card');
 const header=node('div','','field-title');
 header.append(node('h2',L('Desa','Village')),button(L('Tutup','Close'),()=>{villageOpen=false;renderCare(false);},'leave-village','quiet'));
 root.append(header);
 const tabs=node('div','','field-row');
 for(const id of people){
  const tab=button(neighbors[id].name,()=>showVillage(id),'person-'+id);
  tab.setAttribute('aria-pressed',String(id===who));tabs.append(tab);
 }
 card.append(portrait(who,['♡','♥','♥♥♥'][relation(known)]+' · '+known),node('p',L(...guest.dialogue)));
 if(who==='sari')card.append(node('p',known>=3?L('Tenda baru dan lampion kembar terbuka.','New awning and paired lanterns unlocked.'):L('Lampion kembar setelah 3 pesanan.','Twin lanterns after 3 orders.')));
 if(who===order.person){
  const q=ingredients(s,{[order.good]:order.amount});
  const value=Math.floor((q.value+s.progression.credit3000%3000)/3000);
  const trade=button(L('Kirim ','Deliver ')+fmt(order.amount/COZY_GOODS[order.good].scale,2)+' '+name(order.good)+
   (q.missing?L(' · stok kurang',' · insufficient stock'):' · +'+(value+order.bonus)),()=>operate('trade',undefined,order.id),'deliver-special','primary wide');
  trade.disabled=!!q.missing;
  card.append(node('p',L('Permintaan khusus · bonus ','Special order · bonus ')+order.bonus),trade);
 }
 const choose=node('div','','field-row');
 for(const [i,[good,n]] of guest.goods.entries()){
  if(who===order.person&&order.good===good)continue;
  choose.append(button(name(good)+' × '+fmt(n/COZY_GOODS[good].scale,2),()=>operate('offer',undefined,who,i+1),'offer-'+good));
 }
 card.append(node('p',L('Pilih satu permintaan lain tanpa biaya.','Switch the open request for free.')),choose,
  button(L('Temui di ','Meet at ')+name(guest.site),()=>focusKind(guest.site),'meet-'+who,'wide'));
 root.append(card,tabs);
 if(giftAvailable(s,'twins'))root.append(jumpToSite('twins'));
 root.append(node('h3',L('KALENDER DESA','VILLAGE CALENDAR')),
 node('p',today.date+'/'+today.month+' · '+L('Tahun ','Year ')+today.year+' · '+(today.wet?L('Musim hujan · tampungan 6 L/j','Wet season · collect 6 L/h'):L('Kemarau · tampungan 4 L/j','Dry season · collect 4 L/h'))));
 if(f){
  const paid=v?.lastFair===today.day;
  const complete=button(f.icon+' '+L(...f.label)+' · '+(paid?L('Tuntas','Done'):L('Kirim ','Deliver ')+name(f.good)+' × '+f.amount+' · +'+f.bonus+L(' bonus',' bonus')),()=>operate('festival',undefined,today.id),'festival','primary wide');
  complete.disabled=paid||!!ingredients(s,{[f.good]:f.amount}).missing;root.append(complete);
 }
 root.append(node('p',L('Pasar Pagi · hari ','Morning market · day ')+today.nextMorning+' · 06.00–12.00'));
 const schedule=document.createElement('details');
 schedule.append(node('summary',L('Jadwal dan koleksi','Dates and collection')));
 for(const [key,fair] of Object.entries(fairs)){
  schedule.append(node('p',(v?.souvenirs.includes(key)?'✓ ':'')+fair.icon+' '+L(...fair.label)+' · '+
   (key==='independence'?'17/8':L('tiap ','every ')+fair.period+L(' hari',' days'))+' · '+name(fair.good)+' × '+fair.amount+' · +'+fair.bonus));
 }
 root.append(schedule);
 root.append(node('h3',L('LIMA TUJUAN PILIHAN','FIVE OPTIONAL GOALS')));
 const earned=earnedBadges(s);
 const focuses=['garden','coop','warung','hydro','gazebo'];
 for(const [i,key] of goals.entries()){
  const hit=earned.includes(key)||v?.gifts.includes(key);
  const b=button((hit?'🏅 ':'○ ')+L(...badges[key])+' ›',()=>focusKind(focuses[i]),'goal-'+key,'wide');
  root.append(b);
 }
 if(giftAvailable(s,'jasmine'))root.append(jumpToSite('jasmine'));
 if(s.house?.level)root.append(node('p',L('Setelah rumah, jaga suplai warung atau ajak tamu ke saung.','After the cottage, supply the stall or invite guests to the pavilion.')));
 root.append(button(guiding?L('Ulangi petunjuk','Replay tips'):L('Lanjutkan panduan','Resume tips'),()=>guideMode(true),'restart-guide','wide'));
}
const moduleLabels=/** @type {Record<string,[string,string]>} */({
 idle:['Siapkan selada','Prepare lettuce'],off:['Pompa mati · nyalakan','Pump off · switch on'],ready:['Siap panen','Harvest ready'],
 water:['Air habis · isi reservoir','Empty · refill reservoir'],power:['Daya rendah · tunggu atau pasang panel','Low power · wait or add solar'],
 filter:['Filter kotor · bilas dengan 1 L','Dirty filter · rinse with 1 L'],running:['Mengalir','Flowing']
});
/** @param {import('./cozy-village.js').Site} t */
function kitchenPanel(t){
 const s=session.state,slots=productSlots(s);
 stat(root,L('Slot olahan & pesanan','Products & reservations'),slots.used+' / '+slots.capacity);
 if(t.kind==='warung')root.append(portrait('sari',L('Jual ke pembeli','Sell to customers')));
 if(t.job){
  const job=t.job,p=RECIPES[job.recipe],hours=job.finish-s.tick;
  const collect=button((hours>0?L('Sisa ','Remaining ')+hours+L(' jam',hours===1?' hour':' hours'):L('Ambil ','Collect '))+ ' · '+name(p.good),async()=>{
   const result=await operate('take',t.id);if(result?.ok){stored=false;pickGood(p.good);}
  },'take-product','primary wide');
  collect.disabled=hours>0;
  root.append(collect,node('p',L('Bahan telah terpakai. Satu slot dicadangkan.','Ingredients used. One slot is reserved.')));
 }else{
  root.append(node('p',L('Nilai tambah dihitung sebelum pembulatan. Pecahan koin disimpan.','Value added is shown before rounding. Fractions carry over.')));
  const options=Object.entries(RECIPES).filter(([,p])=>p.kind===t.kind).map(([id])=>({id,q:recipeQuote(s,id)}));
  options.sort((a,b)=>Number(!!a.q.missing)-Number(!!b.q.missing));
  for(const {id,q} of options){
   const card=node('section','','field-card');
   card.append(node('strong',name(q.good)+' · '+q.hours+L(' jam',' h')),node('p',
    Object.entries(q.needs).map(([k,n])=>fmt(n/COZY_GOODS[k].scale,2)+' '+name(k)).join(' + ')+
    (id==='veggie'?L(' · mutu ≥ 90%',' · quality ≥ 90%'):'')));
   if(q.missing)card.append(node('p',L('Kurang ','Need ')+name(q.missing)+L(' · biaya ',' · cost ')+q.cost));
   else{
    card.append(node('p',L('Jual bahan ','Raw value ')+fmt(q.base,2)+L(' · biaya ',' · cost ')+q.cost+
     L(' · jual hasil ',' · payout ')+q.payout+L(' · nilai tambah +',' · added value +')+fmt(q.margin,2)));
    const row=node('div','','field-row');
    row.append(button(L('Olah','Make'),()=>operate('cook',t.id,id),'cook-'+id,'primary'),
     button(L('Jual bahan','Sell ingredients'),()=>{pickGood(Object.keys(q.needs)[0]);go('market');},'raw-'+id));
    card.append(row);
   }
   root.append(card);
  }
 }
 root.append(jumpToSite('warehouse'));
}
/** @param {import('./cozy-village.js').Site} t */
function sitePanel(t){
 const s=session.state,v=s.village,kind=t.kind,group=VILLAGE_CATALOG[kind],def=modules[kind],p=production(t);
 root.append(node('h2',name(kind)));
 const actions=node('div','','field-row');
 /** @param {string} label @param {string} action @param {string} [choice] @param {number} [amount] @param {string} [style] */
 function add(label,action,choice,amount,style=''){
  const b=button(label,()=>operate(action,t.id,choice,amount),'site-'+action+'-'+(choice??amount??''),style);actions.append(b);return b;
 }
 if(kind==='sign'){
  const label=document.createElement('input');label.maxLength=24;label.value=t.label;
  label.setAttribute('aria-label',L('Nama kebun','Farm name'));
  root.append(label,button(L('Simpan nama','Save name'),()=>operate('name',t.id,label.value),'set-name'));
 }
 if(kind==='tank'||kind==='catchment'||def||p){
  stat(root,L('Air lokal','Local water'),t.water+' / '+waterLimit(t)+' L');
  stat(root,L('Air bersama · cadangan','Shared · reserved'),fmt(s.water,1)+' L · '+s.irrigation.reserve+' L');
  if(kind!=='catchment'){
   const n=Math.max(0,Math.min(waterLimit(t)-t.water,Math.floor(s.water-s.irrigation.reserve)));
   add(L('Isi ','Fill ')+n+' L','fill',undefined,waterLimit(t)).disabled=!n;
  }
  if(['tank','catchment'].includes(kind)){
   stat(root,L('Limpasan total','Total overflow'),(v?.overflow??0)+' L');
   add(L('Kembalikan hingga 20 L','Return up to 20 L'),'drain',undefined,20).disabled=!t.water;
   root.append(node('p',L('Katup terbuka meneruskan hujan ke tandon dan tandon ke modul kosong.','Open valves route rain to tanks and tanks to empty modules.')));
  }
 }
 if(def||['tank','solar'].includes(kind)){
  stat(root,L('Angin & surya','Wind & solar'),(v?.power??0)+' / 120 Wh');
  const soil=v?.priority==='plants';
  add((soil?'✓ ':'')+L('Petak dulu','Beds first'),'priority','plants');
  add((!soil?'✓ ':'')+L('Modul dulu','Modules first'),'priority','tech');
 }
 if(def){
  const reason=moduleReason(s,t);
  root.append(node('p',L(...moduleLabels[reason]),'notice'));
  stat(root,L('Kemajuan','Progress'),t.work+' / '+def.hours+' h');
  root.append(node('p',L('Petak terbuka · 3 selada, 18 jam, siram 30 L.','Open bed · 3 lettuce, 18 h, 30 L watering.')),
   node('p',def.crop+L(' selada terlindung · ',' sheltered lettuce · ')+def.litres+' L · '+def.wh+' Wh/h'));
  if(kind==='aqua'){
   root.append(node('p',L('Kolam → pompa → filter → akar → kolam. Susut 1 L/jam.','Pond → pump → filter → roots → pond. Loss 1 L/h.')));
   stat(root,L('Nila · filter','Tilapia · filter'),t.fish+' g · '+t.filter+'/12 h');
   add(L('Bilas · 1 L','Flush · 1 L'),'filter').disabled=!t.filter;
  }
  if(!t.active)add(L('Mulai · 1 benih + ','Start · 1 seed + ')+def.price+L(' koin',' coins'),'startModule',undefined,undefined,'primary');
  if(t.work>=def.hours)add(L('Panen','Harvest'),'take',undefined,undefined,'primary');
 }
 if(kind==='ducks'||kind==='silo'){
  stat(root,L('Pakan','Feed'),fmt(t.feed)+' g');
  add(L('Beli 2 kg · 5 koin','Buy 2 kg · 5 coins'),'supply');
  if(s.inventory.some(l=>l.type==='feedPack'))add(L('Pakai pakan olahan','Use milled feed'),'feedPack');
  if(kind==='silo')for(const dest of s.layout.items.filter(p=>['ducks','coop','goatShelter','pond','barn'].includes(p.kind)))add(L('Kirim 500 g · ','Send 500 g · ')+name(dest.kind),'dispense',dest.id,500);
 }
 if(p){
  stat(root,name(p.good),t.stock+' / 12');
  stat(root,L('Produksi','Yield'),'+'+p.count+' · '+t.work+'/'+p.hours+' h');
  const pause=!t.on?L('Produksi berhenti. Pilih Aktifkan.','Production paused. Choose Enable.'):
   t.stock+p.count>12?L('Ruang kurang. Ambil hasil lebih dulu.','Collect the stored goods to make room.'):
   !t.water?L('Isi air untuk melanjutkan.','Refill water to resume.'):
   kind==='ducks'&&t.feed<10?L('Tambahkan pakan agar bebek bertelur.','Add feed so the ducks can lay eggs.'):'';
  if(pause)root.append(node('p',pause,'notice'));
  const hint=kind==='ducks'?L('Bebek memakai 10 g pakan per jam. Sediakan air minum.','Ducks eat 10 g of feed each hour. Keep drinking water available.'):
   kind==='hive'?L('Lebah membantu pohon buah selama kotak aktif, berair dan berisi kurang dari 6 madu.','Bees help fruit trees while the hive is on, has water and holds fewer than 6 honey.'):
   L('Jaga persediaan air. Lebah bisa mempercepat pertumbuhan buah setiap 12 jam.','Keep water available. Bees can speed up fruit growth every 12 hours.');
  root.append(node('p',hint));
  if(t.stock){add(L('Ambil 1','Take 1'),'take',undefined,1);add(L('Ambil semua','Take all'),'take',undefined,12,'primary');}
 }
 if(kind==='composter'){
  stat(root,L('Kompos','Compost'),t.stock+' / 6 · '+t.work+' / 8 h');
  if(!t.active)for(const crop of Object.keys(COZY_CROPS))add('1 '+name(crop)+' → '+L('kompos','compost'),'compost',crop);
  if(t.stock)for(const plot of s.plots.filter(p=>!p.crop&&!v?.prepared.includes(p.id)).slice(0,6))
   add(L('Petak ','Bed ')+(plot.id+1)+' · +10%','fertilize',undefined,plot.id+1);
 }
 if(kind==='warehouse'){
  const slots=productSlots(s);stat(root,L('Slot olahan','Product slots'),slots.used+' / '+slots.capacity);
 }
 if(kind==='gazebo'){
  root.append(node('p',L('Satu rombongan per hari. Kunjungan 3 jam, +3 XP per tamu setelah pamit.','One party per day. A 3 h visit awards 3 XP per guest after farewell.')));
  if(!t.active)for(let n=1;n<=3;n++)add(L('Undang ','Invite ')+n,'invite',undefined,n);
  else add(L('Pamit · ','Farewell · ')+t.feed,'farewell').disabled=s.tick<t.work+3;
 }
 if(['technology','water','grow','animals'].includes(group.category)&&kind!=='warehouse')add(t.on?L('Matikan','Switch off'):L('Aktifkan','Switch on'),'toggle');
 if(group.category==='decor')root.append(node('p',L('Hiasan kebun · tanpa produksi.','Garden decoration · no production.')));
 root.append(actions);
 const edit=node('div','','field-row');
 edit.append(button(L('Pindahkan','Move'),()=>beginMove(t.id),'move-site'),button(L('Warna ','Color ')+(t.color+1)+'/4',()=>operate('paint',t.id,undefined,(t.color+1)%4+1),'paint-site'),
  button(L('Desa','Village'),()=>showVillage(),'site-village'));
 root.append(edit);
 if(kind==='workbench'||kind==='warung')kitchenPanel(t);
 if(kind==='warehouse'||p||group.category==='work'||def)basket(root,true);
}
/** @type {import('./cozy-album.js').Picture|null} */let photo=null;
function photoMode(){
 if(!world||placement)return;
 running=false;session.resetClock();render();toolbar.open=false;world.photographing=true;
 document.body.classList.add('photograph');
 el('snap').textContent=L('Ambil foto','Take photo');
 el('exit-photo').textContent=L('Kembali','Back');
 el('snap').focus({preventScroll:true});
}
function endPhoto(){
 if(world)world.photographing=false;
 document.body.classList.remove('photograph');el('open-album').focus({preventScroll:true});
}
function album(){
 const d=dialog('choice-dialog'),box=el('choice-body');
 box.replaceChildren(node('h2',L('Album kebun','Farm album')));
 if(!d.open)d.showModal();
 const error=()=>box.prepend(node('p',L('Foto belum tersimpan. Periksa ruang lokal. Progres kebun tetap aman.','Photo not saved. Check local storage. Your farm save is safe.'),'notice'));
 try{
  const items=pictures(localStorage);
  /** @param {import('./cozy-album.js').Picture} pic */
  const picture=pic=>{
   const img=document.createElement('img');img.src=pic.image;img.alt=L('Hari ','Day ')+pic.day+' · '+pic.hour+'.00';img.className='photo';return img;
  };
  /** @param {number} i @param {boolean} remove */
  const save=(i,remove=false)=>{
   try{changePhoto(localStorage,items,i,remove?null:photo);photo=null;album();}catch{error();}
  };
  box.append(node('p',items.length+' / 12 · '+L('Hanya di peramban ini. Foto tidak termasuk ekspor kebun.','Only in this browser. Photos are excluded from farm exports.')));
  if(photo){
   box.append(picture(photo));
   if(items.length<12)box.append(button(L('Simpan foto','Save photo'),()=>save(items.length),'save-photo','primary wide'));
   else box.append(node('p',L('Album penuh. Pilih foto untuk diganti.','Album full. Choose a photo to replace.')));
   box.append(button(L('Batalkan','Cancel'),()=>{photo=null;album();},'discard-photo','wide'));
  }else box.append(button(L('Mode foto','Photo mode'),()=>{d.close();photoMode();},'photo-mode','primary wide'));
  for(const [i,pic] of items.entries()){
   const row=node('section','','field-card'),img=picture(pic);
   const label=photo?L('Ganti','Replace'):L('Hapus','Delete');
   row.append(img,node('p',img.alt),button(label,()=>{
    row.replaceChildren(img,node('p',label+' '+img.alt+'?'),button(L('Ya, ','Yes, ')+label,()=>save(i,!photo),'apply-photo-'+i),button(L('Batal','Cancel'),album,'cancel-photo-'+i));
   },'edit-photo-'+i));box.append(row);
  }
 }catch{error();}
}
el('snap').onclick=()=>{
 if(!world)return;
 try{
  world.renderer.render(world.scene,world.camera);
  photo=capture(world.renderer.domElement,session.state.tick);endPhoto();album();
 }catch{endPhoto();toast(L('Foto tidak dapat dibuat.','Could not capture photo.'));}
};
el('exit-photo').onclick=endPhoto;
el('open-album').onclick=()=>{photo=null;album();};
el('dock-village').onclick=()=>showVillage();
function marketPanel(){
 root.append(button(L('Warga & acara','Neighbors & events'),()=>showVillage(),'market-village','wide'));
 basket(root,true);housingShortcut();
 root.append(node('h2',L('Dari farm, untuk tetangga.','From your farm to the neighborhood.')));
 foodDeliveryPanel(true);
 root.append(node('p',L('Jual hasil saat kamu mau, atau simpan untuk pesanan. Bonus diterima setelah seluruh kebutuhan pesanan tersedia.','Sell produce when you choose, or keep it for orders. Bonuses arrive when the complete order is available.')));business(root);if(session.state.progression.credit3000>0)stat(root,L('Kredit tersimpan','Stored credit'),fmt(session.state.progression.credit3000/3000,3)+L(' koin',' coins'));if(session.state.progression.debtCoins>0){stat(root,L('Sisa uang muka lama','Legacy advance balance'),fmt(session.state.progression.debtCoins));root.append(button(L('Bayar uang muka · maks. ','Repay advance · up to ')+fmt(Math.min(session.state.coins,session.state.progression.debtCoins)),()=>command('repayDebt'),'repay-debt'));}orders(root);inventory(root);root.append(node('h3',L('CATATAN TRANSAKSI','TRANSACTION HISTORY')));const ledger=node('ul','','ledger');for(const entry of session.state.ledger.slice(-12).reverse()){const row=node('li');row.append(node('span',ledgerName(entry.type)),node('strong',(entry.amount>0?'+':'')+fmt(entry.amount),entry.amount<0?'expense':'income'));ledger.append(row);}if(!ledger.children.length)root.append(node('p',L('Transaksi pertamamu akan tercatat di sini.','Your first transaction will appear here.')));root.append(ledger);const f=facilityFor('market');if(f){const actions=node('div','','actions');actions.append(button(L('Lihat dalam market','View market interior'),()=>go('inside:'+f.id),'interior-market'),button(L('Pindahkan market','Move market'),()=>beginMove(f.id),'move-market'));root.append(actions);}
}
/** @param {string} type */
function ledgerName(type){if(type==='processing')return L('Biaya olah','Processing');if(type==='module_start')return L('Mulai modul','Module start');if(type.startsWith('build_'))return L('Bangun ','Build ')+name(type.slice(6));return /** @type {Record<string,string>} */({seed_purchase:L('Beli benih','Seeds'),water_purchase:L('Isi air','Water refill'),feed_purchase:L('Beli pakan','Feed'),animal_purchase:L('Beli hewan','Animals'),animal_sale:L('Jual ternak','Animal sale'),produce_sale:L('Penjualan hasil','Produce sale'),sale_revenue:L('Penjualan hasil','Produce sale'),order_revenue:L('Hasil pesanan','Order produce'),order_bonus:L('Bonus pesanan','Order bonus'),meal_purchase:L('Pesan makanan','Meal order'),facility_upgrade:L('Upgrade fasilitas','Facility upgrade'),house_upgrade:L('Upgrade rumah','House upgrade'),land_expansion:L('Perluasan lahan','Land expansion')})[type]||L('Transaksi farm','Farm transaction');}
function irrigationSettings(){
 const state=session.state;
 const {prepare,reserve}=state.irrigation;
 const section=node('section','','irrigation-settings');
 section.append(node('h3',L('Irigasi bersama','Shared irrigation')));
 const next=forecastIrrigation(state);
 stat(section,L('Pemakaian jam berikutnya','Next hour irrigation'),fmt(next.used)+' L');
 stat(section,L('Air tersisa setelah 1 jam','Supply after 1 hour'),fmt(next.remaining,1)+' L');
 const targets=node('label');
 const check=document.createElement('input');
 check.type='checkbox';check.checked=prepare;
 targets.append(check,document.createTextNode(L(' Siapkan juga petak kosong',' Prepare empty beds too')));
 const label=node('label',L('Cadangan untuk ternak (L)','Livestock reserve (L)'));
 const field=document.createElement('input');
 field.type='number';field.min='0';field.max='1000';field.step='1';field.value=String(reserve);field.required=true;
 label.append(field);
 section.append(targets,label,button(L('Simpan pengaturan','Save settings'),()=>{
  if(field.reportValidity())void command('irrigation',{reserve:field.valueAsNumber,prepare:check.checked},L('Prioritas air disimpan.','Water priorities saved.'));
 },'irrigation-save'));
 root.append(section);
}
function renderCare(restoreFocus=true){const focus=restoreFocus&&document.activeElement instanceof HTMLElement?document.activeElement.dataset.action:'';root.replaceChildren();const state=session.state,view=selected,entityId=view.startsWith('inside:')?view.slice(7):view;let facility=state.facilities.find((/** @type {any} */f)=>f.id===entityId);if(!facility)facility=state.facilities.find((/** @type {any} */f)=>f.animals.some((/** @type {any} */a)=>a.id===entityId));const item=state.layout.items.find((/** @type {any} */p)=>p.id===entityId),plot=view.startsWith('bed.')?state.plots.find((/** @type {any} */p)=>'bed.'+p.id===view):null;
 const house=view===HOUSE_KIND||item?.kind===HOUSE_KIND;
 el('nav-house').textContent=name(HOUSE_KIND);
 document.querySelector('.world-heading')?.classList.toggle('compact',view!=='overview');const title=house?name(HOUSE_KIND):plot?L('Petak ','Bed ')+(plot.id+1):facility?name(facility.kind):view==='garden'?L('Kebun sayur.','Vegetable garden.'):view==='overview'?'':name(view);el('panel-eyebrow').textContent=view==='market'||facility?.kind==='market'?L('USAHA & HASIL FARM','FARM BUSINESS & PRODUCE'):L('CATATAN FARM','FARM NOTES');if(view==='overview')el('view-title').replaceChildren(document.createTextNode(L('Sedikit lahan.','A little land.')),document.createElement('br'),document.createTextNode(L('Banyak kehidupan.','A lot of life.')));else el('view-title').textContent=(view.startsWith('inside:')?L('Di dalam · ','Inside · '):'')+title;
 const site=state.village?.sites.find(t=>t.id===entityId);
 const dock=villageOpen?'village':house?'home':plot||view==='garden'?'garden':site?'build':view==='market'||facility?.kind==='market'?'market':facility||['coop','goatShelter','barn','pond'].includes(view)?'animals':'';
 for(const tab of document.querySelectorAll('.quick-nav button')){
  tab.classList.toggle('active',tab.id==='dock-'+dock);
  if(tab.id==='dock-'+dock)tab.setAttribute('aria-current','true');else tab.removeAttribute('aria-current');
 }
 world?.hamlet?.pinBeds(view==='garden'&&!villageOpen?chosen:[],state);
 if(villageOpen)villagePanel();else if(site)sitePanel(site);else if(house)housePanel();else if(plot)bedPanel(plot);else if(view==='garden')gardenPanel();else if(facility?.kind==='market'||view==='market')marketPanel();else if(facility?.kind==='pump'){root.append(node('h2',name('pump')),node('p',L('Pompa mendahulukan tanaman yang paling kering. Setiap petak mendapat hingga 1 L per jam.','The pump prioritizes the driest crops. Each bed gets up to 1 L per hour.')));const actions=node('div','','actions');actions.append(button(facility.enabled?L('Matikan pompa','Turn pump off'):L('Nyalakan pompa','Turn pump on'),()=>command('togglePump',{facility:facility.id}),'toggle-pump'),button(L('Pindahkan','Move'),()=>beginMove(facility.id),'move-pump'));root.append(actions);irrigationSettings();supplies(root);}else if(facility)facilityPanel(facility);else if(['barn','coop','goatShelter','pond'].includes(view))unstarted(view);else if(item){root.append(node('h2',name(item.kind)),node('p',L('Bagian dari farm milikmu. Pindahkan dan putar untuk membuat tata letak baru.','Part of your farm. Move and rotate it to create a new arrangement.')),button(L('Pindahkan','Move'),()=>beginMove(item.id),'move-decoration'));}else overview();
 const bounds=COZY_LAND_BOUNDS[state.land.level],area=house?HOUSE_KIND:plot?'garden':facility?.kind||view;el('location-label').textContent=view==='overview'?L('SELURUH FARM','WHOLE FARM'):title.toUpperCase();el('world').dataset.selected=view;el('world').dataset.land=JSON.stringify(bounds);for(const nav of document.querySelectorAll('.destinations [data-view]'))nav.classList.toggle('active',nav.getAttribute('data-view')===area);if(session.readOnly){const warning=node('p',explain(session.status),'read-only');root.prepend(warning);for(const b of root.querySelectorAll('button'))if(!b.dataset.action?.startsWith('focus')&&!b.dataset.action?.startsWith('interior'))b.disabled=true;}if(focus){const next=root.querySelector('[data-action="'+CSS.escape(focus)+'"]');if(next instanceof HTMLElement)next.focus({preventScroll:true});}}
function renderSaveStatus(){el('save-status').textContent=busy?L('Menyimpan…','Saving…'):session.readOnly?explain(session.status):session.status==='saveReady'?L('Tanpa akun · progres tersimpan setelah tindakan pertama.','No account · progress saves after your first action.'):session.status==='saveMigrationPreview'?L('Progres lama terbaca. Arsip dibuat sebelum perubahan pertama.','Legacy progress loaded. An archive is saved before your first change.'):L('Progres tersimpan di perangkat ini · tanpa akun','Progress saved on this device · no account');}
function render(){updateHud();const s=session.state;mixer.tick=s.tick;mixer.zone=selected;el('coin-value').textContent=fmt(s.coins);el('level-value').textContent=String(s.progression.level);el('beds-value').textContent=String(s.plots.length);const time=String(s.tick%24).padStart(2,'0')+':00';el('day-value').textContent=fmt(Math.floor(s.tick/24)+1)+' · '+time;el('toolbar-day-value').textContent=el('day-value').textContent;el('toolbar-coins-value').textContent=fmt(s.coins);el('clock-time').textContent=L('Hari ','Day ')+(Math.floor(s.tick/24)+1)+' · '+time;el('pause').textContent=running?L('Ⅱ Jeda waktu','Ⅱ Pause time'):L('▶ Mulai waktu','▶ Start time');el('world').dataset.revision=String(s.revision);el('world').dataset.inventory=String(s.inventory.length);el('world').dataset.saveStatus=session.status;try{world?.sync(s);}catch(error){el('world').dataset.runtimeError='true';console.error('Farm graphics update failed; progress remains saved',error);}renderCare();renderSaveStatus();}
function openBuild(){
 const catalog=el('build-catalog'),state=session.state;
 catalog.replaceChildren();
 const tabs=node('div','','field-row build-tabs');
 const names=/** @type {Record<string,[string,string]>} */({base:['Dasar','Basics'],...categories});
 const cards=node('div','','site-cards');
 /** @param {string} category */
 const list=category=>{
  for(const b of tabs.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.action==='category-'+category));
  cards.replaceChildren();
  for(const [kind,def] of Object.entries(COZY_BUILD_CATALOG)){
   if((VILLAGE_CATALOG[kind]?.category||'base')!==category)continue;
   const count=state.layout.items.filter(p=>p.kind===kind).length,price=buildPrice(state,kind);
   const card=button('',()=>{dialog('build-dialog').close();void beginBuild(kind);},'catalog-'+kind,'catalog-card');
   const locked=kind==='twins'&&!giftAvailable(state,kind);
   const offer=locked?L('3 pesanan Bu Sari','3 Bu Sari orders'):giftAvailable(state,kind)?L('Hadiah','Gift'):price?fmt(price)+L(' koin',' coins'):L('Gratis','Free');
   card.append(node('strong',name(kind)),node('small',offer+' · '+count+'/'+def.limit),node('small',def.width+' × '+def.depth+' m'));
   card.disabled=session.readOnly||count>=def.limit||locked;
   cards.append(card);
  }
 };
 for(const [key,title] of Object.entries(names))tabs.append(button(L(...title),()=>list(key),'category-'+key));
 catalog.append(tabs,cards);list('base');
 const expand=button(L('Perluas lahan · ','Expand land · ')+(180*(state.land.level+1)),()=>{void command('expand').then(result=>{if(result?.ok){dialog('build-dialog').close();go('overview');}});},'expand-land','catalog-card');
 expand.append(node('small',L('Lahan ','Land ')+(COZY_LAND_BOUNDS[state.land.level].maxX*2)+' × '+(COZY_LAND_BOUNDS[state.land.level].maxZ*2)+' m'));
 expand.disabled=session.readOnly||state.land.level>=2;catalog.append(expand);dialog('build-dialog').showModal();
}
/** @param {string} id */function beginMove(id){const p=session.layout.items.find((/** @type {any} */p)=>p.id===id);if(!p)return;placement={item:{...p},mode:'move'};showPlacement();}
/** @param {string} kind */
async function beginBuild(kind){
 if(!await prepareModels(kind))return;
 const state=session.state,id=kind==='bed'?'bed.'+state.plots.length:!state.layout.items.some(p=>p.id===kind)?kind:kind+'.'+state.layout.nextId;
 if(kind===HOUSE_KIND&&houseSalesCoins(state)<buildPrice(state,kind)){
  go(HOUSE_KIND);
  return;
 }
 const start=kind===HOUSE_KIND?(findPlacement(state,kind,id)??HOUSE_SITE):findPlacement(state,kind,id)??{x:0,z:6,rotation:0};
 placement={item:{id,kind,x:start.x,z:start.z,rotation:start.rotation},mode:'build'};
 showPlacement();
}
function showPlacement(){
 if(!placement)return;
 const panel=el('placement');
 panel.hidden=false;
 el('placement-title').textContent=(placement.mode==='move'?L('Pindahkan ','Move '):L('Bangun ','Build '))+name(placement.item.kind);
 input('place-x').value=String(placement.item.x);
 input('place-z').value=String(placement.item.z);
 /** @type {HTMLSelectElement} */(el('place-rotation')).value=String(placement.item.rotation);
 updatePlacement();
 {
  toolbar.open=false;
  setCareOpen(false);
  input('place-x').focus({preventScroll:true});
 }
}
function updatePlacement(){
 if(!placement)return;
 placement.item={...placement.item,x:Number(input('place-x').value),z:Number(input('place-z').value),rotation:Number(/** @type {HTMLSelectElement} */(el('place-rotation')).value)};
 const price=placement.mode==='move'?0:buildPrice(session.state,placement.item.kind);
 const houseBuild=placement.item.kind===HOUSE_KIND&&placement.mode==='build';
 const issue=session.previewPlacement(placement.item)||(houseBuild&&houseSalesCoins(session.state)<price?'houseSalesRequired':'');
 el('placement-valid').textContent=issue?explain(issue):L('Posisi tersedia. Biaya: ','Position available. Cost: ')+fmt(price)+L(' koin.',' coins.');
 el('placement-valid').classList.toggle('danger',!!issue);
 /** @type {HTMLButtonElement} */(el('placement-confirm')).disabled=!!issue||session.readOnly;
 world?.preview(placement.item);
 world?.previewValid(!issue);
}
function cancelPlacement(){placement=null;el('placement').hidden=true;world?.preview(null);}
function updateCameraShortcutHints(){
 const hints=cameraResetShortcutHints(navigator,language);
 for(const [id,hint]of Object.entries({'camera-undo':hints.undo,'camera-redo':hints.redo})){
  const button=el(id);button.title=hint.title;button.setAttribute('aria-keyshortcuts',hint.shortcuts);
 }
}
const cameraTouchInput=matchMedia('(pointer: coarse)');
const gestureModeKey = 'myfarmtwin.ui.camera-gesture-mode.v1';
const gestureStorage = browserStorage();
const dataDialog = dialog('data-dialog');
const gestureModeSelect = /** @type {HTMLSelectElement} */(el('gesture-hint-mode'));
const gestureResetButton = /** @type {HTMLButtonElement} */(el('gesture-input-reset'));
const gestureResetRegion = el('gesture-reset-region');
const gestureResetFeedback = el('gesture-reset-feedback');
const gestureResetToggle = el('gesture-reset-countdown-toggle');
const gestureResetPausedNote = el('gesture-reset-paused-note');
const gestureResetHoverNote = el('gesture-reset-hover-note');
const gestureResetResumedNote = el('gesture-reset-resumed-note');
const gestureResetCountdownNotes = [gestureResetPausedNote, gestureResetHoverNote, gestureResetResumedNote];
const gestureResetCompletedNote = el('gesture-reset-completed-note');
const gestureResetHelp = el('gesture-reset-help');
const gestureResetHelpSpace = el('gesture-reset-help-space');
const gestureResetConfirmationSpace = el('gesture-reset-confirmation-space');
const gestureResetProgress = el('gesture-reset-confirmation-progress');
const gestureResetSeconds = el('gesture-reset-confirmation-seconds');
const gestureResetConfirmationDuration = 3000;
const gestureResetSuspensionGap = 1000;
const gestureInputNotice = el('gesture-input-notice');
const activeGestureStatus = el('gesture-active-input');
const activeGestureType = el('gesture-active-type');
const activeGestureSource = el('gesture-active-source');
/** @param {unknown} value @returns {'auto'|'touch'|'mouse'} */
function parseGestureMode(value) {
 return value === 'touch' || value === 'mouse' ? value : 'auto';
}
/** @returns {'auto'|'touch'|'mouse'} */
function readGestureMode() {
 try { return parseGestureMode(gestureStorage?.getItem(gestureModeKey)); }
 catch { return 'auto'; }
}
let gestureMode = readGestureMode();
let gestureModeSaved = true;
/** @type {'status'|'outgoing'|'confirmation'|'completion'} */let gestureResetHelpPhase = 'status';
/** @type {Animation|null} */let gestureResetAnimation = null;
/** @type {number|null} */let gestureResetFrame = null;
/** @type {number|null} */let gestureResetWatchFrame = null;
let lastGestureResetFrameAt = 0;
let gestureResetHovered = false;

function cancelGestureResetAnimation() {
 if (gestureResetFrame !== null) window.cancelAnimationFrame(gestureResetFrame);
 gestureResetFrame = null;
 gestureResetAnimation?.cancel();
 gestureResetAnimation = null;
 gestureResetFeedback.removeAttribute('data-hover-paused');
}

function hideGestureResetToggle() {
 const focused = document.activeElement === gestureResetToggle;
 gestureResetToggle.hidden = true;
 gestureResetToggle.setAttribute('aria-pressed','false');
 if (focused) gestureModeSelect.focus({preventScroll:true});
}

function hideGestureResetCountdown() {
 hideGestureResetToggle();
 gestureResetFeedback.removeAttribute('data-confirmation');
 gestureResetFeedback.removeAttribute('data-resumed');
 gestureResetFeedback.removeAttribute('data-completed');
 gestureResetProgress.style.removeProperty('transform');
 for (const note of gestureResetCountdownNotes) {
  note.style.removeProperty('opacity');
  note.style.removeProperty('visibility');
 }
}

function stopWatchingGestureResetFeedback() {
 if (gestureResetWatchFrame !== null) window.cancelAnimationFrame(gestureResetWatchFrame);
 gestureResetWatchFrame = null;
}

function clearGestureResetConfirmation() {
 stopWatchingGestureResetFeedback();
 cancelGestureResetAnimation();
 hideGestureResetCountdown();
 gestureResetHovered = false;
 gestureResetHelpPhase = 'status';
}

function canShowGestureResetFeedback() {
 return dataDialog.open && !document.hidden && document.hasFocus();
}

function gestureResetFramesInterrupted(now = Date.now()) {
 // A device can suspend rendering without a lifecycle event. Use wall time so sleep still counts.
 return gestureResetWatchFrame !== null && now - lastGestureResetFrameAt >= gestureResetSuspensionGap;
}

function canContinueGestureResetFeedback(now = Date.now()) {
 if (canShowGestureResetFeedback() && !gestureResetFramesInterrupted(now)) return true;
 refreshGestureResetStatus();
 return false;
}

function watchGestureResetFeedback() {
 const now = Date.now();
 if (!canContinueGestureResetFeedback(now)) return;
 lastGestureResetFrameAt = now;
 gestureResetWatchFrame = window.requestAnimationFrame(watchGestureResetFeedback);
}

/**
 * @param {HTMLElement} element
 * @param {Keyframe[]} keyframes
 * @param {KeyframeAnimationOptions} options
 * @param {() => void} [onFinish]
 */
function animateGestureReset(element, keyframes, options, onFinish) {
 const animation = element.animate(keyframes, {...options,fill:'both'});
 gestureResetAnimation = animation;
 animation.onfinish = () => {
  if (gestureResetAnimation !== animation || !canContinueGestureResetFeedback()) return;
  cancelGestureResetAnimation();
  onFinish?.();
 };
}

/** @param {number} fromOpacity @param {number} toOpacity @param {() => void} [onFinish] */
function fadeGestureResetHelp(fromOpacity, toOpacity, onFinish) {
 if (fromOpacity === toOpacity || matchMedia('(prefers-reduced-motion: reduce)').matches) {
  onFinish?.();
  return;
 }
 animateGestureReset(
  gestureResetFeedback,
  [{opacity:fromOpacity},{opacity:toOpacity}],
  {duration:200,easing:'ease-out'},
  onFinish,
 );
}

function showGestureResetCompletion() {
 gestureResetFrame = null;
 if (!canContinueGestureResetFeedback()) return;
 // Let an in-progress reset press resolve before announcing completion.
 if (gestureResetButton.matches(':active')) {
  gestureResetFrame = window.requestAnimationFrame(showGestureResetCompletion);
  return;
 }
 hideGestureResetCountdown();
 gestureResetHelpPhase = 'completion';
 gestureResetHelp.textContent = '';
 gestureResetFeedback.dataset.completed = 'visible';
}

function finishGestureResetConfirmation() {
 hideGestureResetToggle();
 gestureResetProgress.style.transform = 'scaleX(0)';
 fadeGestureResetHelp(1, 0, () => {
  gestureResetFeedback.dataset.confirmation = 'finished';
  gestureResetFrame = window.requestAnimationFrame(showGestureResetCompletion);
 });
}

/** @param {Animation} countdown */
function updateGestureResetSeconds(countdown, track = true) {
 if (gestureResetAnimation !== countdown) return;
 if (gestureResetFrame !== null) window.cancelAnimationFrame(gestureResetFrame);
 gestureResetFrame = null;
 const elapsed = Number(countdown.currentTime ?? 0);
 const remaining = Math.max(1, Math.ceil((gestureResetConfirmationDuration - elapsed) / 1000));
 const label = String(remaining);
 if (gestureResetSeconds.textContent !== label) gestureResetSeconds.textContent = label;
 if (track && remaining > 1 && (countdown.playState === 'running' || countdown.pending)) {
  gestureResetFrame = window.requestAnimationFrame(() => {
   gestureResetFrame = null;
   updateGestureResetSeconds(countdown);
  });
 }
}

function activeGestureResetCountdown() {
 const countdown = gestureResetAnimation;
 return countdown?.effect instanceof KeyframeEffect && countdown.effect.target === gestureResetProgress ? countdown : null;
}

function freezeGestureResetCountdown() {
 const countdown = activeGestureResetCountdown();
 if (countdown) updateGestureResetSeconds(countdown, false);
 gestureResetProgress.style.transform = getComputedStyle(gestureResetProgress).transform;
 for (const note of gestureResetCountdownNotes) {
  const {opacity,visibility} = getComputedStyle(note);
  note.style.opacity = opacity;
  note.style.visibility = visibility;
 }
 gestureResetFeedback.dataset.confirmation = 'outgoing';
}

function syncGestureResetCountdownPause() {
 const countdown = activeGestureResetCountdown();
 if (!countdown) return;
 const manuallyPaused = gestureResetToggle.getAttribute('aria-pressed') === 'true';
 const paused = gestureResetHovered || manuallyPaused;
 if (paused && countdown.playState === 'running') {
  countdown.pause();
  gestureResetFeedback.removeAttribute('data-resumed');
 }
 if (!paused && countdown.playState === 'paused') {
  countdown.play();
  gestureResetFeedback.setAttribute('data-resumed','');
 }
 gestureResetFeedback.toggleAttribute('data-hover-paused', gestureResetHovered && !manuallyPaused && countdown.playState === 'paused');
 updateGestureResetSeconds(countdown);
}

/** @param {PointerEvent & {sourceCapabilities?: {firesTouchEvents?: boolean}|null}} event */
function updateGestureResetHover(event) {
 if (event.pointerType !== 'mouse' || event.sourceCapabilities?.firesTouchEvents) return;
 gestureResetHovered = event.type === 'pointerenter';
 syncGestureResetCountdownPause();
}

function holdGestureResetConfirmation() {
 gestureResetFeedback.dataset.confirmation = 'visible';
 const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
 animateGestureReset(
  gestureResetProgress,
  [{transform:'scaleX(1)'},{transform:reduceMotion ? 'scaleX(1)' : 'scaleX(0)'}],
  {duration:gestureResetConfirmationDuration,easing:'linear'},
  finishGestureResetConfirmation,
 );
 syncGestureResetCountdownPause();
}

function showGestureResetConfirmation() {
 hideGestureResetCountdown();
 gestureResetHelpPhase = 'confirmation';
 gestureResetFeedback.dataset.confirmation = 'entering';
 gestureResetSeconds.textContent = String(gestureResetConfirmationDuration / 1000);
 updateCameraGestureHint();
 gestureResetToggle.hidden = false;
 fadeGestureResetHelp(0, 1, holdGestureResetConfirmation);
}

gestureResetRegion.addEventListener('pointerenter', updateGestureResetHover);
gestureResetRegion.addEventListener('pointerleave', updateGestureResetHover);
gestureResetRegion.addEventListener('pointercancel', updateGestureResetHover);
gestureResetCompletedNote.addEventListener('animationend', () => {
 if (gestureResetHelpPhase !== 'completion' || !canContinueGestureResetFeedback()) return;
 if (gestureResetCompletedNote.getAnimations().some(animation => animation.pending || animation.playState === 'running')) return;
 gestureResetFeedback.removeAttribute('data-completed');
 gestureResetHelpPhase = 'status';
 updateCameraGestureHint();
 fadeGestureResetHelp(0, 1, stopWatchingGestureResetFeedback);
});
gestureResetToggle.addEventListener('click', () => {
 if (gestureResetToggle.hidden) return;
 const paused = gestureResetToggle.getAttribute('aria-pressed') === 'true';
 gestureResetToggle.setAttribute('aria-pressed',String(!paused));
 gestureResetHovered = false;
 syncGestureResetCountdownPause();
});

function updateCameraGestureHint() {
 const hint = el('gesture-hint');
 const automatic = gestureMode === 'auto';
 const hasLastInput = cameraGestureInput.hasInput();
 const touch = automatic ? cameraGestureInput.getInput() === 'touch' : gestureMode === 'touch';
 hint.textContent = cameraGestureHint(touch, language);
 hint.dataset.gestureInput = touch ? 'touch' : 'pointer';
 hint.dataset.gestureSource = automatic ? (hasLastInput ? 'last' : 'primary') : 'manual';
 hint.dataset.gestureMode = gestureMode;

 gestureResetButton.disabled = !automatic || !hasLastInput;
 activeGestureStatus.hidden = !automatic;
 let resetHelp = L('Mode manual. Pilih Otomatis untuk mereset.', 'Manual mode. Choose Automatic to reset.');
 if (automatic) {
  const inputName = touch ? L('Sentuh', 'Touch') : 'Mouse';
  const status = L('Input aktif · ', 'Active input · ') + inputName;
  const source = hasLastInput ? L('Input terakhir', 'Last input') : L('Input utama perangkat', 'Primary device input');
  if (activeGestureType.textContent !== status) activeGestureType.textContent = status;
  if (activeGestureSource.textContent !== source) activeGestureSource.textContent = source;
  resetHelp = hasLastInput
   ? L('Ikuti input terakhir atau input utama perangkat.', 'Follow the last input or the device’s primary input.')
   : L('Belum ada riwayat input.', 'No input history yet.');
 }
 const confirmation = L('Petunjuk kembali mengikuti input utama perangkat.', 'Camera hints now follow the device’s primary input.');
 if (gestureResetHelpSpace.textContent !== resetHelp) gestureResetHelpSpace.textContent = resetHelp;
 if (gestureResetConfirmationSpace.textContent !== confirmation) gestureResetConfirmationSpace.textContent = confirmation;
 // Preserve the outgoing text and let the completion cue finish before showing status again.
 if (gestureResetHelpPhase === 'outgoing' || gestureResetHelpPhase === 'completion') return;
 const shownHelp = gestureResetHelpPhase === 'confirmation' ? confirmation : resetHelp;
 if (gestureResetHelp.textContent !== shownHelp) gestureResetHelp.textContent = shownHelp;
}
const cameraGestureInput = watchCameraGestureInput(window, cameraTouchInput, (_input, _previous, reason) => {
 // The watcher reports changes to either the active input or its source.
 if (dataDialog.open && gestureMode === 'auto' && reason !== 'reset') {
  clearGestureResetConfirmation();
 }
 updateCameraGestureHint();
}, gestureStorage);

function renderGestureMode() {
 gestureModeSelect.value = gestureMode;
 const notice = gestureModeSaved ? '' : L('Pilihan berlaku untuk sesi ini. Browser tidak dapat menyimpannya.', 'The choice applies to this session. The browser could not save it.');
 if (gestureInputNotice.textContent !== notice) gestureInputNotice.textContent = notice;
}
function translateGestureSettings() {
 el('gesture-settings-title').textContent = L('Petunjuk kamera', 'Camera hints');
 el('gesture-mode-label').textContent = L('Mode petunjuk kamera', 'Camera hint mode');
 el('gesture-mode-auto').textContent = L('Otomatis', 'Automatic');
 el('gesture-mode-touch').textContent = L('Sentuh', 'Touch');
 el('gesture-mode-mouse').textContent = L('Mouse', 'Mouse');
 gestureResetButton.textContent = L('Reset input terakhir', 'Reset last input');
 gestureResetToggle.setAttribute('aria-label',L('Jeda hitung mundur konfirmasi','Pause confirmation countdown'));
 gestureResetPausedNote.textContent = L('Dijeda · Ketuk untuk lanjut','Paused · Tap to resume');
 gestureResetHoverNote.textContent = L('Dijeda · Geser kursor keluar untuk lanjut','Paused · Move the cursor away to resume');
 gestureResetResumedNote.textContent = L('Dilanjutkan','Resumed');
 gestureResetCompletedNote.textContent = L('Selesai','Done');
 renderGestureMode();
}

/** @param {ReturnType<typeof parseGestureMode>} mode */
function applyGestureMode(mode) {
 if (mode !== gestureMode) clearGestureResetConfirmation();
 gestureMode = mode;
 updateCameraGestureHint();
 renderGestureMode();
}

gestureModeSelect.addEventListener('change', () => {
 const mode = parseGestureMode(gestureModeSelect.value);
 gestureModeSaved = gestureStorage !== null;
 try { gestureStorage?.setItem(gestureModeKey, mode); }
 catch { gestureModeSaved = false; }
 applyGestureMode(mode);
});
window.addEventListener('storage', event => {
 if (!gestureStorage || event.storageArea !== gestureStorage || (event.key !== gestureModeKey && event.key !== null)) return;
 gestureModeSaved = true;
 applyGestureMode(readGestureMode());
});
function prepareGestureResetFadeOut() {
 let currentOpacity = Number(getComputedStyle(gestureResetFeedback).opacity);
 if (gestureResetHelpPhase === 'completion') {
  // Let the shared fade take over at the opacity of the checkmark and its text.
  currentOpacity *= Number(getComputedStyle(gestureResetCompletedNote).opacity);
  gestureResetFeedback.dataset.completed = 'outgoing';
 }
 if (gestureResetFeedback.hasAttribute('data-confirmation')) {
  freezeGestureResetCountdown();
 }
 cancelGestureResetAnimation();
 hideGestureResetToggle();
 gestureResetFeedback.removeAttribute('data-resumed');
 gestureResetHelpPhase = 'outgoing';
 return currentOpacity;
}

gestureResetButton.addEventListener('click', () => {
 if (!canShowGestureResetFeedback() || gestureResetButton.disabled) return;
 if (gestureResetFramesInterrupted()) refreshGestureResetStatus();
 const entering = gestureResetFeedback.dataset.confirmation === 'entering';
 const confirmationPending = entering || gestureResetHelpPhase === 'outgoing';
 // A reset during either fade can use the same transition into a fresh countdown.
 const outgoingOpacity = confirmationPending ? null : prepareGestureResetFadeOut();
 gestureResetHovered = false;
 if (entering) gestureResetToggle.setAttribute('aria-pressed','false');
 if (!cameraGestureInput.reset()) {
  clearGestureResetConfirmation();
  updateCameraGestureHint();
  gestureInputNotice.textContent = L('Petunjuk direset untuk sesi ini. Browser tidak dapat menghapus input tersimpan.', 'Hints reset for this session. The browser could not clear the saved input.');
  return;
 }
 renderGestureMode();
 if (gestureResetWatchFrame === null) watchGestureResetFeedback();
 if (outgoingOpacity !== null) fadeGestureResetHelp(outgoingOpacity, 0, showGestureResetConfirmation);
});
async function confirmPlacement(){if(!placement)return;const {item,mode}=placement,result=await act(()=>mode==='move'?session.move(item.id,item):session.build(item.kind,item),L('Tata letak farm tersimpan.','Farm layout saved.'));if(result?.ok){cancelPlacement();go(result.id||item.id);}}
function updateHud(){
 const s=session.state,hour=s.tick%24;
 const skies=/** @type {Record<string,string>} */({rainy:L('Hujan','Rain'),cloudy:L('Berawan','Cloudy'),hot:L('Panas','Hot'),sunny:L('Cerah','Clear')});
 el('farm-time').textContent=L('Hari ','Day ')+(1+Math.floor(s.tick/24))+' · '+String(hour).padStart(2,'0')+':00';
 el('farm-weather').textContent=skies[s.weather];
 el('farm-water').textContent=fmt(s.water,1)+' L';el('farm-cash').textContent=fmt(s.coins);
 const ready=s.plots.some(p=>cropReady(p.crop));
 const need=s.plots.some(p=>p.crop&&!cropReady(p.crop)&&p.lastWaterTick<p.crop.plantedTick&&p.soilWaterMm<35);
 const house=houseSalesCoins(s)>=50&&!s.house?.level;
 const out=!s.seeds[seed];
 el('objective').textContent=house?L('Bangun rumah','Build home'):s.inventory.some(l=>l.quality>0)?L('Buka keranjang','Open basket'):ready?L('Panen','Harvest'):need?L('Siram','Water'):s.plots.some(p=>p.crop)?L('Cek panen','Check harvest'):out?L('Pilih benih','Choose seeds'):L('Mulai tanam','Start planting');
 for(const [id,label] of Object.entries({
  'quick-garden':L('Kebun','Garden'),'quick-animals':L('Ternak','Animals'),'quick-market':L('Pasar','Market'),
  'quick-build':L('Bangun','Build'),'quick-home':L('Rumah','Home'),'quick-map':L('Peta','Map'),
  'quick-all':L('Seluruh kebun','Whole farm'),'quick-focus':L('Fokus','Focus'),'quick-back':L('Kembali','Back')
 }))el(id).textContent=label;
 el('quick-village').textContent=L('Desa','Village');el('open-album').textContent=L('Foto','Photo');
 el('open-album').setAttribute('aria-label',L('Foto & album','Photo & album'));
 el('help-choice').setAttribute('aria-label',L('Tutup','Close'));
}
el('objective').onclick=()=>{
 const s=session.state;
 if(houseSalesCoins(s)>=50&&!s.house?.level)go('house');
 else if(s.inventory.some(l=>l.quality>0)){stored=false;go('market');}
 else{
  const mature=s.plots.filter(p=>cropReady(p.crop));
  const planted=s.plots.filter(p=>p.crop);
  if(mature.length)chosen=mature.map(p=>p.id);
  else if(planted.length)chosen=planted.map(p=>p.id);
  go('garden');
 }
};
el('dock-garden').onclick=()=>go('garden');
el('dock-animals').onclick=livestockMenu;
el('dock-market').onclick=()=>go('market');
el('dock-build').onclick=openBuild;
el('dock-home').onclick=()=>go('house');
el('quick-all').onclick=()=>{go('overview');setCareOpen(false);};
el('quick-focus').onclick=()=>go(selected==='overview'||selected==='garden'?'bed.'+chosen[0]:selected);
el('quick-back').onclick=()=>{if(placement)cancelPlacement();reflectCameraView(world?.back()||'overview');};
el('quick-map').onclick=minimap;
const grip=el('sheet-grip');
let gripStart=0;
grip.onpointerdown=e=>{gripStart=e.clientY;grip.setPointerCapture(e.pointerId);};
grip.onpointerup=e=>{
 if(!grip.hasPointerCapture(e.pointerId))return;
 const dy=e.clientY-gripStart;
 if(dy>88)closeCare();
 else if(Math.abs(dy)>18)farmApp.dataset.tall=String(dy<0);
 grip.releasePointerCapture(e.pointerId);
};
grip.onclick=e=>{if(!e.detail||Math.abs(e.clientY-gripStart)<8)farmApp.dataset.tall=String(farmApp.dataset.tall!=='true');};
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||document.querySelector('dialog[open]')||e.defaultPrevented)return;
 if(world?.photographing){endPhoto();return;}
 if(placement)cancelPlacement();else if(toolbar.open)toolbar.open=false;
 else if(selected.startsWith('inside:'))go(selected.slice(7));else closeCare();
});
function translate(){mixer.panel(el('audio-mix'),L);document.documentElement.lang=language;document.getElementById('farm-home')?.setAttribute('href',language==='id'?'/id/':'/');const strings=/** @type {Record<string,[string,string]>} */({'toolbar-title':['Kontrol','Controls'],'toolbar-day-label':['HARI','DAY'],'toolbar-coins-label':['KOIN','COINS'],'toolbar-expand-label':['Buka','Show'],'toolbar-collapse-label':['Tutup','Hide'],'edition':['FARM TROPIS INDONESIA','AN INDONESIAN TROPICAL FARM'],'view-subtitle':['Tumbuh dengan caramu sendiri.','Grow in your own way.'],'day-label':['HARI','DAY'],'coin-label':['KOIN','COINS'],'level-label':['LEVEL','LEVEL'],'beds-label':['PETAK AKTIF','ACTIVE BEDS'],'nav-overview':['Farm','Farm'],'nav-garden':['Kebun','Garden'],'nav-coop':['Ayam','Hens'],'nav-goat':['Kambing','Goats'],'nav-cow':['Sapi','Cows'],'nav-fish':['Ikan','Fish'],'nav-market':['Pasar','Market'],'nav-build':['Tata lahan','Arrange'],'camera-reset-label':['Reset kamera','Reset camera'],'camera-undo-label':['Undo reset','Undo reset'],'camera-redo-label':['Redo reset','Redo reset'],'clock-label':['WAKTU FARM','FARM TIME'],'advance':['+6 jam','+6 hours'],'advance-day':['+24 jam','+24 hours'],'build-title':['Tata farm sesukamu','Make this farm your own'],'build-help':['Pilih bangunan, atur posisi, lalu konfirmasi. Memindahkan fasilitas milikmu gratis.','Choose a building, set its position, then confirm. Moving your existing facilities is free.'],'placement-label':['ATUR POSISI','SET POSITION'],'placement-help':['Ketuk tanah atau ubah koordinat. Belum ada perubahan sampai dikonfirmasi.','Tap the ground or edit coordinates. Changes apply only after confirmation.'],'placement-cancel':['Batal','Cancel'],'placement-confirm':['Simpan posisi','Confirm position'],'data-title':['Progres & data','Progress & data'],'data-help':['Cadangan mencakup farm, tata letak, dan arsip progres lama. Simpan salinan teks di tempat aman.','Your backup includes farm progress, layout, and legacy archives. Keep a copy of the text somewhere safe.'],'save-text-label':['Salinan farm','Farm backup'],'export-data':['Tampilkan cadangan','Show backup'],'import-data':['Impor dari teks','Import from text'],'recover-data':['Pulihkan cadangan sebelumnya','Recover previous backup'],'legacy-data':['Tampilkan arsip farm lama','Show legacy farm archive']});for(const [id,pair]of Object.entries(strings))el(id).textContent=L(...pair);updateCameraShortcutHints();updateCameraGestureHint();translateGestureSettings();render();}
function translateFarmMenu(){
 el('play-guide-link').textContent=L('Panduan','Guide (ID)');
 careToggle.textContent=L('Menu','Menu');
 el('care-close').setAttribute('aria-label',L('Tutup menu farm','Close farm menu'));
}
translateFarmMenu();
el('language').addEventListener('change',()=>{language=/** @type {HTMLSelectElement} */(el('language')).value==='en'?'en':'id';try{localStorage.setItem('myfarmtwin.locale',language);}catch{/* Optional preference. */}translateFarmMenu();translate();});/** @type {HTMLSelectElement} */(el('language')).value=language;
el('quality').addEventListener('change',()=>world?.setQuality(/** @type {HTMLSelectElement} */(el('quality')).value));
for(const b of document.querySelectorAll('.destinations [data-view]'))b.addEventListener('click',()=>{
 const view=b.getAttribute('data-view')||'overview';
 go(view);
 if(desktopFarm.matches&&view!=='overview'){
  toolbar.open=false;
  carePanel.focus({preventScroll:true});
 }
});
/** @param {import('./cozy-camera-shortcuts.js').CameraHistoryAction} action */
function cameraHistoryAction(action){const redo=action==='redo-reset',view=redo?world?.redoCameraReset():world?.undoCameraReset();if(view){reflectCameraView(view);toast(redo?L('Reset kamera area ini diterapkan lagi.','This area’s camera reset has been reapplied.'):L('Kamera sebelum reset dipulihkan.','The camera before reset has been restored.'));return true;}toast(redo?L('Redo reset belum tersedia untuk area ini.','Redo reset is unavailable for this area.'):L('Undo reset belum tersedia untuk area ini.','Undo reset is unavailable for this area.'));return false;}
for(const b of document.querySelectorAll('[data-camera]'))b.addEventListener('click',()=>{const action=b.getAttribute('data-camera');if(action==='in')world?.zoom(.8);else if(action==='out')world?.zoom(1.25);else if(action==='left')world?.rotate(-Math.PI/8);else if(action==='right')world?.rotate(Math.PI/8);else if(action==='pan'){const pane=el('pan-tools');pane.hidden=!pane.hidden;b.setAttribute('aria-expanded',String(!pane.hidden));}else if(action==='redo-reset'||action==='undo-reset')cameraHistoryAction(action);else if(action==='reset'){if(world){reflectCameraView(world.resetCamera());toast(L('Kamera area ini kembali ke tampilan awal.','This area’s camera is back to its initial view.'));}}else if(action==='back'){reflectCameraView(world?.back()||'overview');}else go('overview');});
for(const b of document.querySelectorAll('[data-pan]'))b.addEventListener('click',()=>{const d=b.getAttribute('data-pan');world?.pan(d==='left'?-1:d==='right'?1:0,d==='up'?1:d==='down'?-1:0);});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&placement){cancelPlacement();return;}if(!e.ctrlKey&&!e.metaKey)return;const editing=e.composedPath().some(target=>target instanceof HTMLElement&&(target.isContentEditable||target.matches('input,textarea,select,[role="textbox"],[role="combobox"],[role="spinbutton"]')));handleCameraResetShortcut(e,{blocked:editing||!!placement||!!document.querySelector('dialog[open]')||document.designMode==='on',available:action=>!!(action==='undo-reset'?world?.canUndoCameraReset():world?.canRedoCameraReset()),run:cameraHistoryAction});});
el('build-open').addEventListener('click',openBuild);el('placement-cancel').addEventListener('click',cancelPlacement);el('placement-confirm').addEventListener('click',()=>{void confirmPlacement();});for(const id of ['place-x','place-z','place-rotation'])el(id).addEventListener('input',updatePlacement);
el('pause').addEventListener('click',()=>{running=!running;session.resetClock();render();});el('advance').addEventListener('click',()=>{void act(()=>session.advance(6),L('Waktu maju 6 jam farm.','Advanced 6 farm hours.'),'advance:6');});el('advance-day').addEventListener('click',()=>{void act(()=>session.advance(24),L('Waktu maju 24 jam farm.','Advanced 24 farm hours.'),'advance:24');});
el('data-open').addEventListener('click',()=>{
 running=false;
 render();
 clearGestureResetConfirmation();
 updateCameraGestureHint();
 translateGestureSettings();
 dataDialog.showModal();
});
dataDialog.addEventListener('beforetoggle', event => {
 if (event.newState === 'closed') clearGestureResetConfirmation();
});
dataDialog.addEventListener('close', () => {
 // The native close event can arrive after the dialog has reopened.
 if (!dataDialog.open) clearGestureResetConfirmation();
});
function refreshGestureResetStatus() {
 if (disposed || !dataDialog.open) return;
 clearGestureResetConfirmation();
 updateCameraGestureHint();
}
document.addEventListener('visibilitychange', refreshGestureResetStatus);
document.addEventListener('freeze', refreshGestureResetStatus);
document.addEventListener('resume', refreshGestureResetStatus);
window.addEventListener('blur', refreshGestureResetStatus);
window.addEventListener('focus', refreshGestureResetStatus);
el('export-data').addEventListener('click',()=>{/** @type {HTMLTextAreaElement} */(el('save-text')).value=session.exportBundle();el('data-status').textContent=L('Cadangan siap. Salin teks secara manual untuk menyimpannya.','Backup ready. Copy this text manually to keep it.');});
if(!namedQa){
el('legacy-data').addEventListener('click',()=>{/** @type {HTMLTextAreaElement} */(el('save-text')).value=session.exportLegacy();el('data-status').textContent=session.state.provenance.native?L('Arsip sebelum migrasi. Perkembangan farm baru tetap ada di cadangan lengkap.','Archive from before migration. New farm progress is in the full backup.'):L('Farm ini dimulai di versi baru; tidak mempunyai arsip lama.','This farm started in the new version and has no legacy archive.');});
el('save-text').addEventListener('input',()=>{importConfirmed=false;el('import-data').textContent=L('Impor dari teks','Import from text');});
el('import-data').addEventListener('click',async()=>{if(!importConfirmed){importConfirmed=true;el('import-data').textContent=L('Konfirmasi ganti farm','Confirm replace farm');el('data-status').textContent=L('Cadangan lama dipertahankan sebelum impor. Klik konfirmasi untuk mengganti farm.','Your previous backup is preserved before import. Confirm to replace this farm.');return;}if(!await prepareModels('all'))return;const result=await act(()=>session.importBundle(/** @type {HTMLTextAreaElement} */(el('save-text')).value));el('data-status').textContent=result?.ok?L('Farm dipulihkan dari cadangan.','Farm restored from backup.'):explain(result?.error||'saveImportInvalid');importConfirmed=false;el('import-data').textContent=L('Impor dari teks','Import from text');if(result?.ok)go('overview');});
el('recover-data').addEventListener('click',async()=>{if(!recoverConfirmed){recoverConfirmed=true;el('recover-data').textContent=L('Konfirmasi pulihkan cadangan','Confirm recover backup');el('data-status').textContent=L('Progres saat ini diarsipkan sebelum pemulihan. Klik sekali lagi untuk melanjutkan.','Current progress is archived before recovery. Click again to continue.');return;}if(!await prepareModels('all'))return;const result=await act(()=>session.recoverBackup());el('data-status').textContent=result?.ok?L('Cadangan sebelumnya dipulihkan.','Previous backup recovered.'):explain(result?.error||'backupMissing');if(result?.ok)go('overview');recoverConfirmed=false;el('recover-data').textContent=L('Pulihkan cadangan sebelumnya','Recover previous backup');});
}else{
 for(const id of ['legacy-data','import-data','recover-data'])el(id).hidden=true;
}
el('retry').addEventListener('click',()=>location.reload());
if(!namedQa)window.addEventListener('storage',event=>{if(COZY_WATCH_KEYS.some(key=>key===event.key)&&event.newValue!==event.oldValue){running=false;native.readOnly=true;native.status='saveConflict';toast(explain('saveConflict'));render();}});
const timer=window.setInterval(async()=>{
 if(disposed||!running||session.readOnly||document.hidden){session.resetClock();return;}
 if(busy||clockBusy)return;
 clockBusy=true;
 try{
  const frame=()=>session.frame(performance.now());
  const result=await intents.submit('clock',()=>namedQa?frame():withSaveLock(frame));
  if(!result)return;
  if(!result.ok){running=false;toast(explain(result.error));}
  render();
 }finally{clockBusy=false;}
},150);
document.addEventListener('visibilitychange',()=>session.resetClock());
if(qaBuild&&engineSession){
 const qa=engineSession;
 const checkpoint=button(L('Simpan checkpoint QA','Save QA checkpoint'),
   ()=>act(()=>qa.checkpoint(),L('Checkpoint QA tersimpan.','QA checkpoint saved.')));
 checkpoint.id='common-engine-checkpoint';
 el('advance-day').insertAdjacentElement('afterend',checkpoint);
}
window.addEventListener('pagehide',()=>{
 disposed=true;
 mixer.dispose();
 cameraGestureInput.dispose();
 clearGestureResetConfirmation();
 window.clearInterval(timer);
 engineSession?.dispose();
 window.clearTimeout(toastTimer);
 world?.dispose();
},{once:true});
translate();
try{world=new CozyWorld(el('world'),{canDeliverFood,onFoodArrival:recordFoodArrival,onMealProgress:recordMealProgress,onCameraUndoChange:(/** @type {boolean} */available)=>el('camera-undo').toggleAttribute('disabled',!available),onCameraRedoChange:(/** @type {boolean} */available)=>el('camera-redo').toggleAttribute('disabled',!available),onSelect:(/** @type {string} */id)=>select(id),onCameraView:(/** @type {string} */id)=>reflectCameraView(id),onPlacement:(/** @type {{x:number,z:number}} */point)=>{if(placement){input('place-x').value=String(point.x);input('place-z').value=String(point.z);updatePlacement();}},onProgress:(/** @type {number} */ready,/** @type {number} */total)=>{const p=/** @type {HTMLProgressElement} */(el('load-progress'));p.max=total;p.value=ready;el('loading-detail').textContent=L('Menyiapkan kehidupan farm · ','Preparing farm life · ')+ready+'/'+total;}});world.renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();running=false;el('loading').hidden=false;el('loading-title').textContent=L('Tampilan perlu dimuat ulang','The view needs reloading');el('loading-detail').textContent=L('Progres tersimpan. Kamu tetap bisa menampilkan cadangan.','Your progress is saved. Backup export is still available.');el('retry').hidden=false;});await world.load(session.state.layout.items.map(f=>f.kind));world.sync(session.state);if(selected!=='overview'){world.select(selected);world.focus(selected,false);}const restoredView=world.restoreCameraPreference();if(restoredView){reflectCameraView(restoredView);if(restoredView==='garden')setCareOpen(true);}
 else if(!world.cameraInteraction&&selected==='overview'&&session.state.revision===0&&session.state.provenance.native===null&&!session.readOnly){
  selected='garden';setCareOpen(true);world.focus('garden',false);world.firstView();renderCare(false);
 }
 el('loading').hidden=true;el('world').setAttribute('aria-busy','false');document.body.dataset.cozyReady='true';el('camera-reset').removeAttribute('disabled');}
catch(error){el('loading-title').textContent=L('Farm belum bisa ditampilkan','The farm could not be displayed');el('loading-detail').textContent=L('Periksa koneksi dan dukungan WebGL 2, lalu coba lagi. Kontrol dan cadangan tetap tersedia.','Check your connection and WebGL 2 support, then retry. Farm controls and backups remain available.');el('retry').hidden=false;document.body.dataset.cozyReady='error';console.error('Farm view failed',error);}
