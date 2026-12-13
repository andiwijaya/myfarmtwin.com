import {createHash} from 'node:crypto';
import {mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {aquaponic, aquaponicPoster, validateFilterGeometry} from '../hydroponic/aquaponic-design.js';
import {articles} from '../hydroponic/articles.js';
import {calculateDesign} from '../hydroponic/engine.js';
import {posterSvg} from '../hydroponic/drawings.js';
import {aquaponicPage, articlePage, articleUrl, designPage, designUrl, galleryPage, homepageFragment, plannerPage, posterUrl} from '../hydroponic/pages.js';
import {pondArticlePage, pondArticlePath, pondHome, pondImages} from '../kolam-ikan/pages.js';
import {cassavaDesignPage, cassavaGuidePage, cassavaHome} from '../tanam-di-tanah/pages.js';
import {coverPath, guidePath, plotPath} from '../tanam-di-tanah/singkong-model.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const mainDesign = 'nft-30-lubang';
const digest = contents => createHash('sha256').update(contents).digest('hex');
const lf = value => value.replaceAll('\r\n', '\n');

function upsertBlock(contents, name, fragment, anchor, before = true) {
  const start = `<!-- ${name}:start -->`;
  const end = `<!-- ${name}:end -->`;
  const section = `${start}\n${fragment}\n${end}`;
  const hasBlock = contents.includes(start);
  if (hasBlock && contents.includes(end)) {
    const first = contents.indexOf(start);
    const last = contents.indexOf(end, first);
    if (last < first || contents.indexOf(start, first + start.length) !== -1 || contents.indexOf(end, last + end.length) !== -1) throw new Error(`Invalid ${name} markers`);
    return contents.slice(0, first) + section + contents.slice(last + end.length);
  }
  if (hasBlock || contents.includes(end) || contents.split(anchor).length !== 2) throw new Error(`Missing or ambiguous ${name} anchor`);
  return contents.replace(anchor, before ? `${section}\n${anchor}` : `${anchor}\n${section}`);
}

async function readDesigns() {
  const source = join(root, 'hydroponic', 'designs');
  const files = (await readdir(source)).filter(file => file.endsWith('.json')).sort();
  const models = await Promise.all(files.map(async file => {
    const d = JSON.parse(await readFile(join(source, file), 'utf8'));
    const model = calculateDesign(d);
    if (`${d.id}.json` !== file) throw new Error(`Filename must match design ID: ${file}`);
    if (model.issues.length) throw new Error(`${file}: ${model.issues.map(issue => issue.message).join('\n')}`);
    return model;
  }));
  const first = models.find(model => model.design.id === mainDesign);
  if (first?.holeCount !== 30) throw new Error('The launch design must have exactly 30 planting holes.');
  return [first, ...models.filter(model => model !== first)];
}

const homeHead = (shareVersion, analyticsVersion) => `  <link rel="stylesheet" href="/hydroponic/home.css">\n  <link rel="stylesheet" href="/hydroponic/share.css">\n  <script type="module" src="/hydroponic/share.js?v=${shareVersion}"></script>\n  <script type="module" src="/hydroponic/analytics.js?v=${analyticsVersion}"></script>`;
const homeNames = {
  '/index.html': ['3D Farming Game & Food Production', 'Play MyFarmTwin, a free 3D farming game set in Indonesia. Grow vegetables, raise animals and explore four interactive food production designs.'],
  '/id/index.html': ['Game Simulasi Pertanian 3D & Produksi Pangan', 'Mainkan MyFarmTwin gratis. Bangun kebun, rawat ternak dan jual panen. Coba simulasi hidroponik, akuaponik, kolam ikan dan kebun singkong.']
};

export async function buildHydroponic() {
  validateFilterGeometry();
  const models = await readDesigns();
  if (models.some(model => model.design.id === aquaponic.design.id)) throw new Error(`Duplicate design ID: ${aquaponic.design.id}`);
  const examples = [...models, aquaponic];
  const dist = join(root, 'dist');
  const files = new Map();
  const addPage = (path, body) => files.set(`${path}index.html`, body.replace(/[ \t]+$/gm, ''));
  addPage('/hydroponic/', galleryPage(examples));
  addPage('/hydroponic/planner/', plannerPage(models));
  for (const model of models) {
    const d = model.design;
    addPage(designUrl(d.id), designPage(model));
    files.set(posterUrl(d), `${posterSvg(model)}\n`);
  }
  files.set(posterUrl(aquaponic.design), `${aquaponicPoster()}\n`);
  for (const article of articles) addPage(articleUrl(article.id), articlePage(article, models[0]));

  for (const name of ['analytics.js', 'aquaponic.js', 'aquaponic-design.js', 'aquaponic-compatible.js', 'planner.js', 'public-nft.js', 'drawings.js', 'engine.js', 'style.css', 'home.css', 'share.js', 'share.css']) {
    files.set(`/hydroponic/${name}`, lf(await readFile(join(root, 'hydroponic', name), 'utf8')));
  }
  const bundled = await Promise.all(['view3d.js', 'aquaponic-view.js'].map(async name => {
    const bundle = await build({absWorkingDir: root, entryPoints: [`hydroponic/${name}`], bundle: true, minify: true,
      write: false, format: 'esm', target: 'es2022', legalComments: 'none', logLevel: 'silent'});
    return [name, bundle.outputFiles[0].text];
  }));
  for (const [name, contents] of bundled) files.set(`/hydroponic/${name}`, contents);
  const nftDigest = digest(['public-nft.js','planner.js','view3d.js','style.css'].map(name=>files.get('/hydroponic/'+name)).join('\n')).slice(0,12);
  for(const [path,body] of files) if(path.endsWith('/index.html')){
    files.set(path,body.replace(/(\/hydroponic\/(?:planner\.js|public-nft\.js|style\.css))"/g,'$1?v='+nftDigest+'"'));
  }
  const aquaponicAssets = ['aquaponic.js', 'aquaponic-design.js', 'aquaponic-compatible.js', 'aquaponic-view.js', 'style.css'];
  const assetVersion = digest(aquaponicAssets.map(name => files.get(`/hydroponic/${name}`)).join('\n')).slice(0,12);
  for (const [name, dependencies] of Object.entries({'aquaponic.js':['aquaponic-design.js','aquaponic-compatible.js'], 'aquaponic-compatible.js':['aquaponic-design.js']})) {
    const path = `/hydroponic/${name}`;
    let source = files.get(path);
    for (const dependency of dependencies) source = source.replace(`'./${dependency}'`, `'./${dependency}?v=${assetVersion}'`);
    files.set(path, source);
  }
  addPage(designUrl(aquaponic.design.id), aquaponicPage(assetVersion));
  files.set('/hydroponic/three-license.txt', lf(await readFile(join(root, 'node_modules', 'three', 'LICENSE'), 'utf8')));

  const ground = '/tanam-di-tanah/';
  const groundModules = ['singkong.js','singkong-article.js','singkong-model.js','singkong-markup.js','singkong.css'];
  for (const name of groundModules) {
    files.set(ground+name,lf(await readFile(join(root,'tanam-di-tanah',name),'utf8')));
  }
  const groundBundle = await build({absWorkingDir:root,entryPoints:['tanam-di-tanah/singkong-view.js'],bundle:true,minify:true,
    write:false,format:'esm',target:'es2022',legalComments:'none',logLevel:'silent'});
  const groundView = groundBundle.outputFiles[0].text.replace(/[ \t]+$/gm,'').replace(/^ +(?=\t)/gm,'');
  files.set(ground+'singkong-view.js',groundView);
  files.set(coverPath,await readFile(join(root,'.'+coverPath)));
  const groundVersion = digest([...groundModules.map(name=>files.get(ground+name)),files.get(ground+'singkong-view.js'),
    files.get('/hydroponic/share.js'),files.get('/hydroponic/style.css')].join('\n')).slice(0,12);
  for (const name of ['singkong.js','singkong-markup.js']) {
    const path = ground+name;
    files.set(path,files.get(path).replace(/(\.\/singkong-(?:model|markup)\.js)'/g,`$1?v=${groundVersion}'`));
  }
  addPage(plotPath,cassavaDesignPage(groundVersion));
  addPage(guidePath,cassavaGuidePage(groundVersion));

  const pondAnalyticsPath = '/kolam-ikan/article-analytics.js';
  const pondStylePath = '/kolam-ikan/article.css';
  const pondViewPath = '/kolam-ikan/pond-view.js';
  const pondLoaderPath = '/kolam-ikan/model-loader.js';
  const analyticsVersion = digest(files.get('/hydroponic/analytics.js')).slice(0, 12);
  const pondAnalytics = lf(await readFile(join(root, '.' + pondAnalyticsPath), 'utf8'))
    .replace("../hydroponic/analytics.js", `../hydroponic/analytics.js?v=${analyticsVersion}`);
  files.set(pondAnalyticsPath, pondAnalytics);
  files.set(pondStylePath, lf(await readFile(join(root, '.' + pondStylePath), 'utf8')));
  for (const path of pondImages) files.set(path, await readFile(join(root, '.' + path)));
  const pondBundle = await build({absWorkingDir: root, entryPoints: [pondViewPath.slice(1)], bundle: true, minify: true,
    write: false, format: 'esm', target: 'es2022', legalComments: 'none', logLevel: 'silent'});
  const pondView = pondBundle.outputFiles[0].text.replace(/[ \t]+$/gm, '').replace(/^ +(?=\t)/gm, '');
  const pondViewVersion = digest(pondView).slice(0, 12);
  files.set(pondViewPath, pondView);
  const pondLoader = lf(await readFile(join(root, '.' + pondLoaderPath), 'utf8'))
    .replace('./pond-view.js', `./pond-view.js?v=${pondViewVersion}`);
  files.set(pondLoaderPath, pondLoader);
  const pondVersion = digest([pondAnalytics, pondLoader, files.get(pondStylePath), files.get('/hydroponic/style.css'), files.get('/hydroponic/share.js')].join('\n')).slice(0, 12);
  addPage(pondArticlePath, pondArticlePage(pondVersion));

  const art=join(root,'hydroponic','art');
  for(const name of (await readdir(art)).sort()){
    if(/^[a-z0-9-]+-v\d+\.(?:webp|jpg)$/.test(name))files.set('/hydroponic/art/'+name,await readFile(join(art,name)));
  }
  const homeVersion=digest(files.get('/hydroponic/home.css')).slice(0,12);
  const shareVersion = digest(files.get('/hydroponic/share.js')).slice(0,12);
  for (const [path, [title, description]] of Object.entries(homeNames)) {
    const current = lf(await readFile(join(dist, `.${path}`), 'utf8'));
    const english = path === '/index.html';
    const assets=homeHead(shareVersion,analyticsVersion).replace('home.css"',`home.css?v=${homeVersion}"`);
    // Migrate both language templates once. The hero now lives inside the generated block.
    const template=current.replace(/(<!-- hydro-gallery:end -->)\s*<a class="game-card"[\s\S]*?<\/a>(?=\s*<\/main>)/,'$1')
      .replace(/<link rel="stylesheet" href="\/home-promo-v3\.css[^"]*">\s*/,'')
      .replace(/data-home-version="[^"]*"/,`data-home-version="${homeVersion}"`)
      .replace(/(<meta property="og:image" content=")[^"]*/, '$1https://myfarmtwin.com/hydroponic/art/farm-share-v1.jpg')
      .replace(/(<meta property="og:image:alt" content=")[^"]*/, '$1'+(english?'An established MyFarmTwin farm in the game':'Tangkapan farm yang sudah berkembang di game MyFarmTwin'));
    const withHead = upsertBlock(template, 'hydro-assets', assets, '</head>');
    const cassava = cassavaHome(english);
    const food = {...cassava, tile: pondHome(english) + cassava.tile};
    const withSection = upsertBlock(withHead, 'hydro-gallery', homepageFragment(examples, english, food), '<main id="main" class="home-main">', false);
    const updated = withSection.replace(/<title>[^<]*<\/title>/, `<title>MyFarmTwin — ${title.replaceAll('&', '&amp;')}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1MyFarmTwin — ${title.replaceAll('&', '&amp;')}`)
      .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`)
      .replace('>Skip to game</a>', '>Skip to content</a>').replace('>Langsung ke game</a>', '>Langsung ke isi</a>');
    if((updated.match(/class="game-card"/g)||[]).length!==1||updated.indexOf('class="farm-lead"')>updated.indexOf('id="home-food-examples"'))throw Error('Invalid home layout '+path);
    files.set(path, updated);
  }

  for(const [path,body] of files)if(path.endsWith('/index.html')){
    files.set(path,body.replace(/(\/hydroponic\/share\.js)(?:\?v=\w+)?"/g,'$1?v='+shareVersion+'"'));
  }
  const sitemap = lf(await readFile(join(dist, 'sitemap.xml'), 'utf8'));
  const publicPaths = ['/hydroponic/', ...examples.map(model => designUrl(model.design.id)), ...articles.map(article => articleUrl(article.id)), plotPath, guidePath, pondArticlePath];
  files.set('/sitemap.xml', upsertBlock(sitemap, 'hydro-pages', publicPaths.map(path => `  <url><loc>https://myfarmtwin.com${path}</loc></url>`).join('\n'), '</urlset>'));

  files.set('/hydroponic/build-info.json', `${JSON.stringify({schema: 1, designs: examples.map(model => ({id: model.design.id, revision: model.design.revision, holes: model.holeCount})),
    sha256: Object.fromEntries([...files].map(([path, contents]) => [path, digest(contents)]))}, null, 2)}\n`);
  for (const [path, contents] of files) {
    const destination = resolve(dist, `.${path}`);
    await mkdir(dirname(destination), {recursive: true});
    await writeFile(destination, contents, 'utf8');
  }
  console.log(`Hydroponic Planner built: ${examples.length} designs, ${articles.length} articles, ${files.size} outputs.`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await buildHydroponic();
