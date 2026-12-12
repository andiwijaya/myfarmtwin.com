/** Shared authoring, placement and panel data. Width and depth include roof overhang.
 * @typedef {{label:[string,string],category:string,price:number,width:number,depth:number,limit:number,model:string,lod:number,access:number[],turns:number[],gift:string}} Definition
 */
export const categories=/** @type {Record<string,[string,string]>} */({
 water:['Air & persediaan','Water & storage'],grow:['Kebun buah','Orchard'],animals:['Ternak kecil','Small animals'],
 work:['Olahan & jualan','Production & sales'],technology:['Teknologi','Technology'],decor:['Dekorasi','Decor'],tour:['Wisata','Visitors'],
});
/** @type {Record<string,Definition>} */const catalog={};
/** @param {string} id @param {string} category @param {string} local @param {string} english @param {number} price
 * @param {number} width @param {number} depth @param {number} [limit] @param {string} [gift] */
function add(id,category,local,english,price,width,depth,limit=4,gift=''){
 catalog[id]={category,label:[local,english],price,width,depth,limit,gift,
  model:'desa_'+id,lod:24,access:[0,depth/2+.75],turns:[0,90,180,270]};
}
add('tank','water','Tandon & katup','Tank & valve',36,2.4,2.4);
add('catchment','water','Penampung hujan','Rain collector',27,3,2);
add('composter','water','Komposter','Compost bin',22,1.6,1.5);
add('warehouse','water','Gudang tambahan','Storehouse',42,4,3.5);
add('silo','water','Silo pakan','Feed silo',30,2.2,2.2);
add('ducks','animals','Kandang bebek','Duck run',60,4.5,4);
add('hive','animals','Kotak lebah','Beehive',45,1.8,1.6);
add('orchardBanana','grow','Pisang buah','Fruit banana',20,2.8,2.8,12);
add('orchardMango','grow','Mangga','Mango',28,3.5,3.5,12);
add('orchardPapaya','grow','Pepaya','Papaya',19,2.5,2.5,12);
add('orchardAvocado','grow','Alpukat','Avocado',30,3.5,3.5,12);
add('orchardCitrus','grow','Jeruk','Orange',23,2.9,2.9,12);
add('orchardCoconut','grow','Kelapa buah','Fruit coconut',30,3.6,3.6,12);
add('warung','work','Warung Bu Sari','Breakfast stall',38,4.2,3.4,2);
add('workbench','work','Meja pengolahan','Processing table',32,2.4,1.6,3);
add('greenhouse','technology','Rumah kaca','Greenhouse',65,4.8,4);
add('hydro','technology','Rak hidroponik','Hydroponic rack',72,3.4,2.6);
add('aqua','technology','Modul akuaponik','Aquaponic module',96,4.5,3.4);
add('solar','technology','Panel surya','Solar panels',32,3.2,2);
add('gazebo','tour','Saung wisata','Visitor pavilion',24,3.7,3.7,3);
add('bench','decor','Bangku taman','Garden bench',5,1.9,.9,12);
add('jasmine','decor','Pot melati','Jasmine pot',4,.8,.8,20,'garden');
add('bamboo','decor','Pagar bambu','Bamboo fence',2,2,.25,64);
add('lantern','decor','Lampion','Paper lantern',5,.85,.85,18);
add('twins','decor','Lampion kembar','Twin lanterns',0,2.1,.9,1,'sari');
add('light','decor','Lampu taman','Garden lamp',7,.8,.8,16);
add('laundry','decor','Jemuran','Clothesline',6,2.6,.9,6);
add('sign','decor','Papan nama','Farm sign',5,1.8,.7,8);
add('barrow','decor','Gerobak dorong','Wheelbarrow',8,1.9,1.2,8);
add('bike','decor','Sepeda','Bicycle',10,2,.85,8);
add('motorbike','decor','Motor parkir','Parked scooter',14,2.3,1,8);
add('bridge','decor','Jembatan kecil','Footbridge',10,2.6,1.6,10);
add('channel','decor','Saluran tradisional','Traditional channel',3,2,.8,36);
add('well','decor','Sumur batu','Stone well',9,1.9,1.9,5);
add('scarecrow','decor','Orang-orangan sawah','Scarecrow',6,1.7,.8,8);
add('hay','decor','Bal jerami','Hay bale',3,1.3,.95,15);
add('hamper','decor','Bakul rotan','Rattan hamper',3,.85,.85,12);
add('lotus','decor','Kolam teratai','Lotus pond',12,2.7,2.1,6);
export const VILLAGE_CATALOG=Object.freeze(catalog);
export const newKinds=Object.freeze(Object.keys(catalog));
/** @param {string} kind */
export function isVillageKind(kind){return Object.hasOwn(catalog,kind);}

/** @type {Record<string,{good:string,hours:number,count:number}>} */
export const orchard={
 orchardBanana:{good:'bananaFruit',hours:30,count:4},orchardMango:{good:'mango',hours:42,count:4},
 orchardPapaya:{good:'papaya',hours:30,count:3},orchardAvocado:{good:'avocado',hours:48,count:4},
 orchardCitrus:{good:'orange',hours:36,count:5},orchardCoconut:{good:'coconut',hours:42,count:4}
};
/** @type {Record<string,{hours:number,litres:number,wh:number,crop:number,fish:number,price:number}>} */
export const modules={
 greenhouse:{hours:18,litres:18,wh:1,crop:4,fish:0,price:1},
 hydro:{hours:14,litres:14,wh:2,crop:4,fish:0,price:1},
 aqua:{hours:18,litres:18,wh:3,crop:4,fish:500,price:8}
};
export const goals=['garden','herder','kitchen','smart','host'];
/** @type {Record<string,[string,string]>} */
export const badges={garden:['Kebun pertama','First garden'],herder:['Peternak & pembudidaya','Animal keeper'],kitchen:['Pengusaha olahan','Artisan'],smart:['Petani cerdas','Smart farmer'],host:['Tuan rumah wisata','Tour host']};
