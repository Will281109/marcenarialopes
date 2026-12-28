import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const initialRoom = params.get('ambiente')?.toLowerCase().includes('closet') ? 'closet' : 'kitchen';

const translations = {
  es: {
    back:'Volver a las inspiraciones', eyebrow:'Configurador 3D · Marcenaria Lopes', title:'Mirá tu ambiente<br><em>tomar forma.</em>', intro:'Elegí el ambiente, combiná módulos y mirá una primera dirección de tu proyecto en tres dimensiones.', stepSpace:'Espacio', stepMaterial:'Material', stepDetails:'Detalles', toolbarNote:'Arrastrá para girar · scroll para acercar', live:'VISUALIZACIÓN EN VIVO', stageHint:'La composición es una referencia inicial de escala y atmósfera.', loading:'Preparando tu ambiente', resetCamera:'Recentrar cámara', chooseRoom:'Empezá por el ambiente', kitchen:'Cocina', closet:'Vestidor', chooseLayout:'Elegí la configuración', measurements:'Medidas aproximadas', meters:'metros', modules:'Cantidad de módulos', moduleHint:'Más módulos, más posibilidades de organización.', modulesUnit:'módulos', width:'Ancho', depth:'Profundidad', height:'Altura', finish:'Acabado del MDF', details:'Detalles que hacen la diferencia', estimate:'Dirección del proyecto', estimateNote:'La inversión se confirma a partir del alcance real.', scopeInitial:'Dirección inicial', scopeExpanded:'Composición ampliada', scopeCustom:'Composición autoral', continue:'Continuar al presupuesto completo', nextTitle:'El próximo paso', nextHeading:'Una imagen para empezar.<br><em>Un proyecto para llamar tuyo.</em>', nextCopy:'Esta visualización ayuda a descubrir proporciones, materiales y prioridades. Después, nuestro equipo transforma esa dirección en un proyecto preciso para tu espacio.', completeFlow:'Llevar esta idea a la atención', saved:'Configuración guardada en este dispositivo.'
  },
  pt: {
    back:'Voltar às inspirações', eyebrow:'Configurador 3D · Marcenaria Lopes', title:'Veja seu ambiente<br><em>ganhar forma.</em>', intro:'Escolha o ambiente, combine módulos e veja uma primeira direção do seu projeto em três dimensões.', stepSpace:'Espaço', stepMaterial:'Material', stepDetails:'Detalhes', toolbarNote:'Arraste para girar · scroll para aproximar', live:'VISUALIZAÇÃO AO VIVO', stageHint:'A composição é uma referência inicial de escala e atmosfera.', loading:'Preparando seu ambiente', resetCamera:'Recentrar câmera', chooseRoom:'Comece pelo ambiente', kitchen:'Cozinha', closet:'Closet', chooseLayout:'Escolha a configuração', measurements:'Medidas aproximadas', meters:'metros', modules:'Quantidade de módulos', moduleHint:'Mais módulos, mais possibilidades de organização.', modulesUnit:'módulos', width:'Largura', depth:'Profundidade', height:'Altura', finish:'Acabamento do MDF', details:'Detalhes que fazem diferença', estimate:'Direção do projeto', estimateNote:'O investimento será confirmado a partir do escopo real.', scopeInitial:'Direção inicial', scopeExpanded:'Composição ampliada', scopeCustom:'Composição autoral', continue:'Continuar para o orçamento completo', nextTitle:'O próximo passo', nextHeading:'Uma imagem para começar.<br><em>Um projeto para chamar de seu.</em>', nextCopy:'Esta visualização ajuda a descobrir proporções, materiais e prioridades. Depois, nossa equipe transforma essa direção em um projeto preciso para o seu espaço.', completeFlow:'Levar esta ideia ao atendimento', saved:'Configuração salva neste dispositivo.'
  }
};

const catalog = {
  kitchen: {
    label: { es:'COCINA', pt:'COZINHA' },
    layouts: { linear:{es:'Lineal',pt:'Linear'}, l:{es:'En L',pt:'Em L'}, u:{es:'En U',pt:'Em U'} },
    materials: [
      {id:'carvalho',name:{es:'Roble miel',pt:'Carvalho mel'},color:'#b5895d',roughness:.7},
      {id:'greige',name:{es:'Greige taupe',pt:'Greige taupe'},color:'#918b82',roughness:.85},
      {id:'sage',name:{es:'Verde salvia',pt:'Verde sálvia'},color:'#6d7b70',roughness:.82},
      {id:'offwhite',name:{es:'Blanco cálido',pt:'Branco quente'},color:'#ded9ce',roughness:.8},
      {id:'grafite',name:{es:'Grafito',pt:'Grafite'},color:'#3d403d',roughness:.75},
      {id:'nogueira',name:{es:'Nogal',pt:'Nogueira'},color:'#51382b',roughness:.72}
    ],
    extras: [
      {id:'island',name:{es:'Isla central',pt:'Ilha central'}},
      {id:'led',name:{es:'LED integrado',pt:'LED integrado'}},
      {id:'tower',name:{es:'Torre de hornos',pt:'Torre de eletros'}},
      {id:'glass',name:{es:'Puertas de vidrio',pt:'Portas de vidro'}}
    ]
  },
  closet: {
    label: { es:'VESTIDOR', pt:'CLOSET' },
    layouts: { linear:{es:'Lineal',pt:'Linear'}, l:{es:'En L',pt:'Em L'} },
    materials: [
      {id:'mel',name:{es:'Madera miel',pt:'Madeira mel'},color:'#9b7048',roughness:.72},
      {id:'greige',name:{es:'Greige',pt:'Greige'},color:'#aca69d',roughness:.86},
      {id:'linen',name:{es:'Lino claro',pt:'Linho claro'},color:'#d9d0c2',roughness:.9},
      {id:'nogueira',name:{es:'Nogal oscuro',pt:'Nogueira escura'},color:'#4c3328',roughness:.68},
      {id:'sage',name:{es:'Verde mineral',pt:'Verde mineral'},color:'#74847a',roughness:.82},
      {id:'white',name:{es:'Blanco suave',pt:'Branco suave'},color:'#e5dfd4',roughness:.9}
    ],
    extras: [
      {id:'island',name:{es:'Isla organizadora',pt:'Ilha organizadora'}},
      {id:'led',name:{es:'LED por sensor',pt:'LED por sensor'}},
      {id:'drawers',name:{es:'Cajones internos',pt:'Gavetas internas'}},
      {id:'glass',name:{es:'Puertas de vidrio',pt:'Portas de vidro'}}
    ]
  }
};

const state = {
  lang: localStorage.getItem('marcenaria-lopes-language') === 'pt-BR' ? 'pt' : 'es',
  room: initialRoom,
  layout: 'linear',
  material: 0,
  extras: new Set(),
  width: 4,
  depth: 2.6,
  height: 2.7,
  modules: 5
};

let scene, camera, renderer, controls, world, floor;
const objects = [];

function t(key){ return translations[state.lang][key] || translations.pt[key] || key; }
function formatMeters(value){ return `${Number(value).toFixed(1).replace('.', ',')} m`; }
function mat(color, roughness=.8, metalness=0){ return new THREE.MeshStandardMaterial({color,roughness,metalness}); }
function addBox(group,name,w,h,d,x,y,z,material,options={}){
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), material);
  mesh.position.set(x,y,z); mesh.name=name; mesh.castShadow=true; mesh.receiveShadow=true; group.add(mesh); objects.push(mesh);
  if(options.edge){ const edges=new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry),new THREE.LineBasicMaterial({color:0x201e19,transparent:true,opacity:.12})); edges.position.copy(mesh.position); edges.rotation.copy(mesh.rotation); group.add(edges); }
  return mesh;
}
function addVerticalPanel(group,x,z,w,h,d,material){ return addBox(group,'panel',w,h,d,x,h/2,z,material,{edge:true}); }
function addCabinet(group,x,z,w,h,d,material,opts={}){
  addBox(group,'cabinet',w,h,d,x,h/2,z,material,{edge:true});
  const doorMaterial=material.clone();
  if(opts.double){ addBox(group,'door-left',w*.47,h*.91,.035,x-w*.24,h/2,z-d/2-.02,doorMaterial); addBox(group,'door-right',w*.47,h*.91,.035,x+w*.24,h/2,z-d/2-.02,doorMaterial); }
  else addBox(group,'door',w*.9,h*.9,.035,x,h/2,z-d/2-.02,doorMaterial);
}
function addShelf(group,x,y,z,w,d,material){ addBox(group,'shelf',w,.045,d,x,y,z,material); }
function clearWorld(){ if(world){ scene.remove(world); world.traverse(obj=>{ if(obj.geometry)obj.geometry.dispose(); if(obj.material){ if(Array.isArray(obj.material))obj.material.forEach(m=>m.dispose()); else obj.material.dispose(); } }); } objects.length=0; }
function buildRoom(){
  clearWorld(); world=new THREE.Group(); scene.add(world);
  const profile=catalog[state.room]; const finish=profile.materials[state.material]; const cabinet=mat(finish.color,finish.roughness); const dark=mat(0x292824,.76); const wall=mat(0xe2ded4,.92); const floorMat=mat(0xb8aa96,.78);
  const w=state.width, d=state.depth, h=state.height;
  floor=addBox(world,'floor',w+3,.08,d+3,0,-.04,0,floorMat);
  addBox(world,'back-wall',w+3,h+.2,.06,0,(h+.2)/2,-d/2-.2,wall);
  addBox(world,'left-wall',.06,h+.2,d+3,-w/2-.2,(h+.2)/2,0,wall);
  const baseH=.82, baseD=.62, gap=.04, count=state.modules; const unitW=(w-gap*(count-1))/count; const backZ=-d/2+baseD/2;
  if(state.room==='kitchen') buildKitchen(world,cabinet,dark,w,d,h,baseH,baseD,count,unitW,backZ);
  else buildCloset(world,cabinet,w,d,h);
  if(state.extras.has('island')){
    const islandW=Math.min(2.25,w*.55), islandD=Math.min(.95,d*.34);
    addCabinet(world,0,-.05,islandW,.88,islandD,cabinet,{double:true}); addBox(world,'island-top',islandW+.06,.07,islandD+.06,0,.92,-.05,mat(0xd1c5b2,.7));
  }
  addLighting(world);
  updateLabels();
}
function buildKitchen(group,cabinet,dark,w,d,h,baseH,baseD,count,unitW,backZ){
  for(let i=0;i<count;i++) addCabinet(group,-w/2+unitW/2+i*(unitW+.04),backZ,unitW,baseH,baseD,cabinet,{double:i%2===0});
  addBox(group,'counter',w+.06,.08,baseD+.08,0,baseH+.04,backZ,mat(0xd1c5b2,.62));
  const upperH=Math.min(1.05,h*.39), upperD=.36, upperTop=h-.28;
  for(let i=0;i<Math.max(2,Math.floor(count*.8));i++){ const x=-w/2+.55+i*((w-1.1)/Math.max(1,Math.floor(count*.8)-1)); addCabinet(group,x,backZ-.02,.58,upperH,upperD,cabinet); }
  addVerticalPanel(group,Math.min(w*.34,w/2-.32),backZ-.03,.62,h-.25,.04,dark);
  addBox(group,'range-hood',.86,.12,.38,Math.min(w*.34,w/2-.32),h-.18,backZ-.03,mat(0x403f3a,.5));
  if(state.extras.has('tower')){ const x=-w/2+.46; addCabinet(group,x,backZ+.02,.75,h-.12,.64,cabinet,{double:true}); addBox(group,'oven',.48,.46,.035,x,h*.53,backZ-.34,mat(0x252624,.42,0.2)); addBox(group,'oven-upper',.48,.42,.035,x,h*.27,backZ-.34,mat(0x252624,.42,0.2)); }
  if(state.extras.has('led')){ const led=mat(0xe6b873,.3,0); addBox(group,'led-strip',w*.74,.025,.025,0,baseH+.11,backZ-baseD/2-.02,led); }
}
function buildCloset(group,cabinet,w,d,h){
  const sideDepth=Math.min(.68,d*.36); const moduleH=h-.2; const bays=state.modules; const bayW=(w-.04*(bays-1))/bays;
  for(let i=0;i<bays;i++){ const x=-w/2+bayW/2+i*(bayW+.04); addVerticalPanel(group,x-sideDepth/2,-d/2+sideDepth/2,bayW,moduleH,sideDepth,cabinet); addShelf(group,x,1.1,-d/2+sideDepth/2,bayW-.08,sideDepth-.08,cabinet); addShelf(group,x,1.85,-d/2+sideDepth/2,bayW-.08,sideDepth-.08,cabinet); addShelf(group,x,h-.3,-d/2+sideDepth/2,bayW-.08,sideDepth-.08,cabinet); if(i%2===0) addBox(group,'hanging-rail',bayW*.74,.035,.035,x,1.43,-d/2+.12,mat(0x8b765d,.5,.35)); }
  addBox(group,'top-rail',w,moduleH*.05,sideDepth+.08,0,moduleH+.02,-d/2+sideDepth/2,cabinet);
  if(state.extras.has('drawers')){ for(let i=0;i<3;i++) addBox(group,'drawer',Math.min(1.4,w*.35),.25,sideDepth-.04,0,.38+i*.29,-d/2+sideDepth/2, cabinet); }
  if(state.extras.has('led')){ const led=mat(0xe6b873,.3,0); addBox(group,'led-strip',w*.9,.025,.025,0,moduleH-.18,-d/2-.01,led); }
  if(state.layout==='l'){ const sideCount=Math.max(2,Math.floor((d-.16)/.72)); const sideW=(d-.16-(sideCount-1)*.04)/sideCount; for(let i=0;i<sideCount;i++){ const z=-d/2+sideW/2+i*(sideW+.04)+.08; addVerticalPanel(group,-w/2+sideDepth/2,z,sideDepth,moduleH,sideW,cabinet); addShelf(group,-w/2+sideDepth/2,1.1,z,sideDepth-.08,sideW-.08,cabinet); addShelf(group,-w/2+sideDepth/2,1.85,z,sideDepth-.08,sideW-.08,cabinet); } }
}
function addLighting(group){
  const lightMat=mat(0xd5b077,.35,0); for(let i=-1;i<=1;i++) addBox(group,'ceiling-light',.12,.035,.12,i*1.15, state.height-.06,0,lightMat);
}
function setupScene(){
  scene=new THREE.Scene(); scene.background=new THREE.Color(0xc5c1b7); scene.fog=new THREE.Fog(0xc5c1b7,10,25);
  camera=new THREE.PerspectiveCamera(37,1,.1,100); camera.position.set(6,4.5,7.4);
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; $('sceneMount').appendChild(renderer.domElement);
  controls=new OrbitControls(camera,renderer.domElement); controls.enableDamping=true; controls.dampingFactor=.06; controls.minDistance=3.5; controls.maxDistance=14; controls.maxPolarAngle=Math.PI*.47; controls.target.set(0,1,0);
  scene.add(new THREE.HemisphereLight(0xfff8e9,0x78756e,2.2)); const key=new THREE.DirectionalLight(0xfff5df,3.5); key.position.set(-4,7,5); key.castShadow=true; key.shadow.mapSize.set(1024,1024); scene.add(key); const fill=new THREE.DirectionalLight(0xc7d5e8,1.3); fill.position.set(5,4,-4); scene.add(fill);
  buildRoom(); resize(); window.addEventListener('resize',resize); animate(); setTimeout(()=>$('stageLoading').classList.add('is-hidden'),700);
}
function resize(){ if(!renderer)return; const mount=$('sceneMount'); const w=mount.clientWidth||800,h=mount.clientHeight||600; camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h,false); }
function animate(){ requestAnimationFrame(animate); controls?.update(); renderer?.render(scene,camera); }
function updateLabels(){ const profile=catalog[state.room]; $('stageLabel').textContent=`${profile.label[state.lang]} · ${profile.layouts[state.layout][state.lang].toUpperCase()}`; $('layoutValue').textContent=profile.layouts[state.layout][state.lang]; $('materialValue').textContent=profile.materials[state.material].name[state.lang]; $('widthOutput').value=formatMeters(state.width); $('depthOutput').value=formatMeters(state.depth); $('heightOutput').value=formatMeters(state.height); $('widthOutput').textContent=formatMeters(state.width); $('depthOutput').textContent=formatMeters(state.depth); $('heightOutput').textContent=formatMeters(state.height); $('moduleOutput').value=state.modules; $('moduleOutput').textContent=state.modules; $('moduleValue').textContent=`${state.modules} ${t('modulesUnit')}`; $('continueBudget').href=`criarorçamento.html?ambiente=${encodeURIComponent(state.room==='kitchen'?'Cozinha':'Closet')}&config3d=${encodeURIComponent(getProjectSummary())}`; }
function renderControls(){ const profile=catalog[state.room];
  $('layoutOptions').innerHTML=Object.entries(profile.layouts).map(([id,name])=>`<button type="button" class="layout-option ${id===state.layout?'is-active':''}" data-layout="${id}"><span class="layout-icon ${id}"></span><span>${name[state.lang]}</span></button>`).join('');
  $('materialOptions').innerHTML=profile.materials.map((m,i)=>`<button type="button" class="material-option ${i===state.material?'is-active':''}" data-material="${i}"><span style="background:${m.color}"></span><small>${m.name[state.lang]}</small></button>`).join('');
  $('extraOptions').innerHTML=profile.extras.map(e=>`<button type="button" class="extra-option ${state.extras.has(e.id)?'is-active':''}" data-extra="${e.id}">${e.name[state.lang]}</button>`).join('');
  document.querySelectorAll('[data-layout]').forEach(b=>b.addEventListener('click',()=>{state.layout=b.dataset.layout; renderControls(); buildRoom(); updateEstimate();}));
  document.querySelectorAll('[data-material]').forEach(b=>b.addEventListener('click',()=>{state.material=Number(b.dataset.material); renderControls(); buildRoom(); updateEstimate();}));
  document.querySelectorAll('[data-extra]').forEach(b=>b.addEventListener('click',()=>{state.extras.has(b.dataset.extra)?state.extras.delete(b.dataset.extra):state.extras.add(b.dataset.extra); renderControls(); buildRoom(); updateEstimate();}));
}
function updateEstimate(){ const scope=state.layout==='u'||state.extras.size>=3?'scopeCustom':state.layout==='l'||state.extras.size>0?'scopeExpanded':'scopeInitial'; $('estimateValue').textContent=t(scope); updateLabels(); }
function getProjectSummary(){ const profile=catalog[state.room]; return `${profile.label.pt} | ${profile.layouts[state.layout].pt} | ${state.width}x${state.depth}x${state.height}m | ${state.modules} módulos | ${profile.materials[state.material].name.pt} | ${[...state.extras].join(',')||'sem extras'}`; }
function applyLanguage(){ document.documentElement.lang=state.lang==='pt'?'pt-BR':'es-PY'; document.querySelectorAll('[data-i18n]').forEach(el=>{ const value=t(el.dataset.i18n); if(value.includes('<'))el.innerHTML=value; else el.textContent=value; }); renderControls(); updateLabels(); updateEstimate(); $('languageToggle').textContent=state.lang==='pt'?'PT / ES':'ES / PT'; }
function chooseRoom(room){ state.room=room; state.layout='linear'; state.material=0; state.modules=room==='kitchen'?5:4; state.extras=new Set(); document.querySelectorAll('[data-room]').forEach(b=>b.classList.toggle('is-active',b.dataset.room===room)); renderControls(); buildRoom(); updateEstimate(); }
['width','depth','height','modules'].forEach(key=>{ const input=$(`${key}Range`); input.addEventListener('input',()=>{state[key]=Number(input.value); buildRoom(); updateEstimate();}); });
document.querySelectorAll('[data-room]').forEach(b=>b.addEventListener('click',()=>chooseRoom(b.dataset.room)));
$('resetCamera').addEventListener('click',()=>{camera.position.set(6,4.5,7.4); controls.target.set(0,1,0); controls.update();});
$('saveProject').addEventListener('click',()=>{ localStorage.setItem('marcenaria-lopes-config3d',JSON.stringify({...state,extras:[...state.extras]})); $('saveProject').textContent=t('saved'); setTimeout(()=>{$('saveProject').textContent=t('save')},2200); });
$('languageToggle').addEventListener('click',()=>{state.lang=state.lang==='pt'?'es':'pt'; localStorage.setItem('marcenaria-lopes-language',state.lang==='pt'?'pt-BR':'es'); applyLanguage();});

const saved=localStorage.getItem('marcenaria-lopes-config3d');
if(saved){ try{ const parsed=JSON.parse(saved); if(parsed.room)state.room=parsed.room; if(parsed.layout)state.layout=parsed.layout; if(Number.isFinite(parsed.material))state.material=parsed.material; if(Array.isArray(parsed.extras))state.extras=new Set(parsed.extras); ['width','depth','height','modules'].forEach(k=>{if(Number.isFinite(parsed[k]))state[k]=parsed[k]}); }catch{} }
$('widthRange').value=state.width; $('depthRange').value=state.depth; $('heightRange').value=state.height; $('moduleRange').value=state.modules;
document.querySelectorAll('[data-room]').forEach(b=>b.classList.toggle('is-active',b.dataset.room===state.room));
applyLanguage(); setupScene(); updateEstimate();
