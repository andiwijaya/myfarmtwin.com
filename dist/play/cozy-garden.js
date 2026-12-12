/** @typedef {NonNullable<import('./engine.js').Plot['crop']>} Crop */
/** @typedef {import('./cozy-domain.js').CozyState} State */

// Allow only accumulated rounding noise, far below the smallest hourly step.
const RIPE = 1 - 1e-12;

/** @param {Crop|null} crop */
export function cropReady(crop) {
  return !!crop && crop.progress >= RIPE;
}

/** @param {Crop} crop */
export function growthPercent(crop) {
  return cropReady(crop) ? 100 : Math.min(99, Math.round(crop.progress * 100));
}

/** @param {Crop} crop @param {number} stages */
export function cropStage(crop, stages) {
  const last = stages - 1;
  return cropReady(crop) ? last : Math.min(last - 1, Math.floor(crop.progress * last + 1e-8));
}

/** @param {Crop} crop @param {{hours:number,stages:number}} config @param {number} factor */
export function growCrop(crop, config, factor) {
  crop.progress += factor / config.hours;
  if (cropReady(crop)) crop.progress = 1;
  crop.stage = cropStage(crop, config.stages);
}

/** Shared pumps never double-water a bed. Prioritize dry plantings, then
 * explicitly requested empty plots. The water reserve is for livestock.
 * @param {State} state
 * @param {{prepare:boolean,reserve:number}} policy
 */
export function irrigate(state, policy) {
  if (!state.facilities.some(f => f.kind === 'pump' && f.enabled)) return 0;
  const dry = state.plots.filter(p => (p.crop || policy.prepare) && p.soilWaterMm < 20);
  dry.sort((a,b) => Number(!a.crop) - Number(!b.crop) || a.soilWaterMm - b.soilWaterMm || a.id - b.id);
  const litres = Math.min(dry.length, Math.max(0, Math.floor(state.water - policy.reserve)));
  for (let i=0; i<litres; i++) dry[i].soilWaterMm++;
  state.water -= litres;
  return litres;
}
