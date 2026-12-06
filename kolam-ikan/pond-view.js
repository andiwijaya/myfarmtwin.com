import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const basins = [
  {front: .15, back: 2.15, bottom: -.20, water: .30, rim: .42},
  {front: 2.30, back: 2.95, bottom: .25, water: .55, rim: .65},
  {front: 3.10, back: 3.60, bottom: .55, water: .80, rim: .90}
];
const outletPositions = [-.36, -.12, .12, .36];
const vector = (x, y, z) => new THREE.Vector3(x, y, z);

function waterSurface(length, receiving) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      seconds: {value: 0}, depth: {value: length}, waterfall: {value: receiving ? 1 : 0},
      deep: {value: new THREE.Color('#315e5a')}, light: {value: new THREE.Color('#7bc1b7')}
    },
    vertexShader: `varying vec2 surfaceUV;
      void main() {
        surfaceUV = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `varying vec2 surfaceUV;
      uniform float seconds, depth, waterfall;
      uniform vec3 deep, light;
      void main() {
        vec2 p = vec2(surfaceUV.x - 0.5, surfaceUV.y * depth);
        float waves = sin(p.x * 31.0 + p.y * 18.0 + seconds * 2.1)
          + sin(p.x * 52.0 - p.y * 31.0 - seconds * 2.9);
        float glint = smoothstep(0.9, 2.0, waves) * 0.22;
        float impact = 0.0;
        for (int i = 0; i < 4; i++) {
          float d = distance(p, vec2(-0.36 + float(i) * 0.24, 0.28));
          float pulse = sin(113.0 * d - seconds * 17.0 + float(i));
          impact += smoothstep(0.68, 1.0, pulse) * exp(-d * 17.0);
        }
        gl_FragColor = vec4(mix(deep, light, clamp(0.23 + glint + impact * waterfall, 0.0, 1.0)), 0.66);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

export function createPondView(host, onContextChange) {
  const renderer = new THREE.WebGLRenderer({antialias: true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const canvas = renderer.domElement;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Model kolam dengan tiga bak dan dua baris pancuran');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e4e9e0');
  const camera = new THREE.OrthographicCamera(-3, 3, 2, -2, .05, 45);
  camera.position.set(4.3, 3.7, -3.7);
  const orbit = new OrbitControls(camera, canvas);
  orbit.target.set(0, .31, 1.86);
  orbit.enablePan = false;
  orbit.minPolarAngle = .27;
  orbit.maxPolarAngle = Math.PI * .48;
  orbit.minZoom = .65;
  orbit.maxZoom = 2.1;
  orbit.update();
  orbit.saveState();

  const fill = new THREE.HemisphereLight('#fffcf1', '#78948c', 2.25);
  const sunlight = new THREE.DirectionalLight('#fff3d9', 2.0);
  sunlight.position.set(-3.5, 6, -1.5);
  sunlight.target.position.set(0, 0, 1.75);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(1024, 1024);
  Object.assign(sunlight.shadow.camera, {left: -3.5, right: 3.5, top: 3.4, bottom: -3.4, near: .1, far: 15});
  sunlight.shadow.normalBias = .025;
  scene.add(fill, sunlight, sunlight.target);

  function mesh(geometry, material, x, y, z) {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(x, y, z);
    scene.add(object);
    return object;
  }

  function box(w, h, d, material, x, y, z) {
    const object = mesh(new THREE.BoxGeometry(w, h, d), material, x, y, z);
    object.castShadow = true;
    object.receiveShadow = true;
  }

  const concrete = new THREE.MeshStandardMaterial({color: '#333d40', roughness: .87});
  const cap = new THREE.MeshStandardMaterial({color: '#485253', roughness: .77});
  const stone = new THREE.MeshStandardMaterial({color: '#c9c6b6', roughness: .98});
  const deckShape = new THREE.Shape([
    new THREE.Vector2(-15, -18), new THREE.Vector2(15, -18),
    new THREE.Vector2(15, 12), new THREE.Vector2(-15, 12)
  ]);
  deckShape.holes.push(new THREE.Path([
    new THREE.Vector2(-.65, 0), new THREE.Vector2(-.65, -3.75),
    new THREE.Vector2(.65, -3.75), new THREE.Vector2(.65, 0)
  ]));
  const deck = mesh(new THREE.ShapeGeometry(deckShape), stone, 0, 0, 0);
  deck.rotation.x = -Math.PI / 2;
  deck.receiveShadow = true;

  const surfaces = basins.map(({front, back, bottom, water, rim}, index) => {
    const length = back - front;
    const center = (front + back) / 2;
    const base = Math.min(0, bottom - .10);
    box(1.3, bottom - base, length, concrete, 0, (base + bottom) / 2, center);
    for (const x of [-.575, .575]) {
      box(.15, rim - base, length, concrete, x, (rim + base) / 2, center);
      box(.15, .014, length, cap, x, rim, center);
    }
    const material = waterSurface(length, index < basins.length - 1);
    const waterPlane = mesh(new THREE.PlaneGeometry(.997, length - .002), material, 0, water, center);
    waterPlane.rotation.x = -Math.PI / 2;
    return material;
  });

  for (const [z, top] of [[.075, .42], [2.225, .65], [3.025, .90], [3.675, .90]]) {
    box(1.3, top + .30, .15, concrete, 0, (top - .30) / 2, z);
    box(1.3, .014, .15, cap, 0, top, z);
  }

  const pipe = new THREE.MeshStandardMaterial({color: '#202628', roughness: .54, side: THREE.DoubleSide});
  const lip = new THREE.MeshStandardMaterial({color: '#636e6c', roughness: .58});
  const flow = new THREE.MeshStandardMaterial({color: '#9cd9d4', emissive: '#316d72', emissiveIntensity: .58,
    roughness: .18, transparent: true, opacity: .62, depthWrite: false});
  const streamPaths = [];
  for (const [rimZ, outletY, impactY] of [[2.15, .527, .30], [2.95, .777, .55]]) {
    for (const x of outletPositions) {
      const tube = mesh(new THREE.CylinderGeometry(.024, .024, .105, 20, 1, true), pipe, x, outletY, rimZ - .049);
      tube.rotation.x = Math.PI / 2;
      mesh(new THREE.TorusGeometry(.023, .0037, 8, 20), lip, x, outletY, rimZ - .102);
      const stream = new THREE.QuadraticBezierCurve3(vector(x, outletY - .006, rimZ - .103),
        vector(x, outletY - .019, rimZ - .234), vector(x, impactY, rimZ - .28));
      mesh(new THREE.TubeGeometry(stream, 21, .012, 8, false), flow, 0, 0, 0);
      streamPaths.push(stream);
    }
  }

  const glintMaterial = new THREE.MeshBasicMaterial({color: '#dcfffa', transparent: true, opacity: .80});
  const glintsPerStream = 7;
  const glints = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 7, 5), glintMaterial, streamPaths.length * glintsPerStream);
  glints.frustumCulled = false;
  scene.add(glints);
  const glint = new THREE.Object3D();
  const tangent = new THREE.Vector3();
  const up = vector(0, 1, 0);

  const fishGeometry = new THREE.SphereGeometry(1, 12, 8);
  const tailGeometry = new THREE.BufferGeometry();
  tailGeometry.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, -.05, -.032, .006, -.10, .032, .006, -.10
  ], 3));
  tailGeometry.computeVertexNormals();
  const fish = ['#f09845', '#eac6a0', '#ed8b3f', '#edddbf'].map((color, index) => {
    const group = new THREE.Group();
    const skin = new THREE.MeshStandardMaterial({color, side: THREE.DoubleSide, roughness: .48});
    const body = new THREE.Mesh(fishGeometry, skin);
    body.scale.set(.022, .014, .058);
    const tail = new THREE.Mesh(tailGeometry, skin);
    group.add(body, tail);
    scene.add(group);
    return {group, tail, offset: index * 1.54};
  });

  let elapsed = 0;
  let previous = 0;
  let frame = 0;
  let inView = false;
  let moving = false;
  let available = true;

  function render() {
    if (available) renderer.render(scene, camera);
  }

  function update() {
    for (const material of surfaces) material.uniforms.seconds.value = elapsed;
    streamPaths.forEach((stream, index) => {
      for (let sample = 0; sample < glintsPerStream; sample++) {
        const phase = (elapsed * 2.25 + sample / glintsPerStream + index * .187) % 1;
        stream.getPoint(phase, glint.position);
        stream.getTangent(phase, tangent);
        glint.quaternion.setFromUnitVectors(up, tangent);
        glint.scale.set(.004, .010 + phase * .008, .004);
        glints.setMatrixAt(index * glintsPerStream + sample, glint.matrix.compose(glint.position, glint.quaternion, glint.scale));
      }
    });
    glints.instanceMatrix.needsUpdate = true;
    for (const {group, tail, offset} of fish) {
      const angle = elapsed * .53 + offset;
      group.position.set(.34 * Math.sin(angle), .276 + .004 * Math.sin(elapsed + offset), 1.08 + .66 * Math.cos(angle));
      group.rotation.y = Math.atan2(.34 * Math.cos(angle), -.66 * Math.sin(angle));
      tail.rotation.y = .29 * Math.sin(elapsed * 7.4 + offset);
    }
  }

  function tick(now) {
    frame = 0;
    elapsed += previous ? Math.min((now - previous) / 1000, .05) : 0;
    previous = now;
    update();
    render();
    syncAnimation();
  }

  function syncAnimation() {
    if (moving && inView && available && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    }
  }

  function resize() {
    const {clientWidth: width, clientHeight: height} = host;
    if (!width || !height) return;
    const aspect = width / height;
    const halfHeight = Math.max(1.44, 1.96 / aspect);
    Object.assign(camera, {left: -halfHeight * aspect, right: halfHeight * aspect, top: halfHeight, bottom: -halfHeight});
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }

  orbit.addEventListener('change', render);
  host.append(canvas);
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncAnimation();
  }).observe(host);
  document.addEventListener('visibilitychange', syncAnimation);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    available = false;
    syncAnimation();
    onContextChange(false);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    available = true;
    renderer.shadowMap.needsUpdate = true;
    resize();
    syncAnimation();
    onContextChange(true);
  });
  update();
  renderer.shadowMap.needsUpdate = true;
  resize();

  return {
    setMoving(value) { moving = value; syncAnimation(); },
    rotate(angle) { orbit.rotateLeft(angle); },
    resetCamera() { orbit.reset(); }
  };
}
