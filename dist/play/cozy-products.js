import {orchard} from './cozy-catalog.js';
/** @typedef {import('./cozy-domain.js').CozyState} State */
/** @typedef {{needs:Record<string,number>,kind:string,hours:number,cost:number,good:string,quality:number}} Recipe */
/** @type {Record<string,[string,string]>} */export const goodsNames={};
/** @type {Record<string,{price:number,unit:string,scale:number}>} */export const extraGoods={};
/** @param {string} id @param {string} local @param {string} en @param {number} price */
function good(id,local,en,price){extraGoods[id]={price,scale:1,unit:'unit'};goodsNames[id]=[local,en];}
good('duckEgg','Telur bebek','Duck egg',9);
good('honey','Madu','Honey',14);
good('bananaFruit','Pisang','Banana',5);
good('mango','Mangga','Mango',8);
good('papaya','Pepaya','Papaya',7);
good('orange','Jeruk','Orange',5);
good('avocado','Alpukat','Avocado',9);
good('coconut','Kelapa','Coconut',8);
good('milkPack','Susu kemasan','Bottled milk',10);
good('yoghurt','Yoghurt','Yogurt',19);
good('cheese','Keju','Cheese',35);
good('flour','Tepung jagung','Corn flour',18);
good('feedPack','Pakan 2 kg','Feed 2 kg',18);
good('sauce','Saus tomat','Tomato sauce',26);
good('omelet','Telur dadar','Omelet',18);
good('grill','Nila bakar','Grilled tilapia',25);
good('fishPack','Nila kemasan','Packed tilapia',23);
good('juice','Jus buah','Fresh juice',15);
good('jam','Selai buah','Fruit jam',17);
good('veggie','Paket sayur premium','Premium vegetables',34);
good('oil','Minyak kelapa','Coconut oil',22);
good('coconutMilk','Santan','Coconut milk',12);
/** @type {Record<string,Recipe>} */const recipes={};
/** @param {string} good @param {Record<string,number>} needs @param {number} hours @param {number} cost @param {string} [kind] @param {number} [quality] @param {string} [id] */
function recipe(good,needs,hours,cost,kind='workbench',quality=.5,id=good){
 recipes[id]={good,needs,hours,cost,kind,quality};
}
recipe('milkPack',{milk:1000},2,2);
recipe('yoghurt',{milk:2000},6,2);
recipe('cheese',{milk:4000},10,3);
recipe('flour',{corn:1},3,1);
recipe('feedPack',{corn:1},2,2);
recipe('sauce',{tomato:2},4,2);
recipe('omelet',{egg:2},2,1,'warung');
recipe('grill',{fish:500},3,3,'warung');
recipe('fishPack',{fish:500},2,2);
recipe('veggie',{lettuce:2,tomato:1},3,2,'workbench',.9);
recipe('oil',{coconut:2},6,3);
recipe('coconutMilk',{coconut:1},2,2,'warung');
for(const {good:fruit} of Object.values(orchard)){
 recipe('juice',{[fruit]:2},2,1,'warung',.5,'juice_'+fruit);
 recipe('jam',{[fruit]:2},4,2,'workbench',.5,'jam_'+fruit);
}
export const RECIPES=Object.freeze(recipes);

/** FIFO sale or conversion. The remainder of every old lot keeps its exact value.
 * @param {State} s @param {Record<string,number>} needs @param {number} [minimum] @param {boolean} [apply] */
export function ingredients(s,needs,minimum=.001,apply=false){
 let quantity=0,totalQuality=0,value=0,missing='';
 const list=[];
 for(const [type,amount] of Object.entries(needs)){
  let left=amount;
  for(const lot of s.inventory){
   if(lot.type!==type||lot.quality<minimum||!left)continue;
   const take=Math.min(left,lot.quantity),part=take===lot.quantity?lot.value3000:Math.floor(lot.value3000*take/lot.quantity);
   value+=part;quantity+=take;totalQuality+=lot.quality*take;left-=take;
   list.push({lot,take,part});
  }
  if(left){missing=type;break;}
 }
 if(apply){
  if(missing)throw Error('ingredientsMissing');
  for(const {lot,take,part} of list){lot.quantity-=take;lot.value3000-=part;}
  s.inventory=s.inventory.filter(l=>l.quantity>0);
 }
 return {missing,value,quality:quantity?totalQuality/quantity:0};
}
/** @param {State} s @param {string} id */
export function recipeQuote(s,id){
 if(!Object.hasOwn(recipes,id))throw Error('recipeMissing');
 const recipe=recipes[id],stock=ingredients(s,recipe.needs,recipe.quality);
 const value=stock.value,base=stock.missing?0:value/3000;
 // The artisan margin follows the inputs. Expensive fruit is never penalized.
 const price=Math.floor(value*1.18+recipe.cost*3000);
 const carry=s.progression.credit3000%3000;
 return {...recipe,...stock,price,base,payout:Math.floor((price+carry)/3000),margin:(price-value)/3000-recipe.cost,expected:s.revision};
}
