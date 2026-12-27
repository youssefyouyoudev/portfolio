const gallery=await(await fetch('./gallery.json')).json(),params=new URLSearchParams(location.search),variant=params.get('variant')||'c';let dark=params.get('theme')==='dark',selected='dashboard-light',update3D;
document.body.classList.toggle('dark',dark);
const view=document.querySelector('#view');document.querySelector('#title').textContent=({a:'A — Photorealistic studio hardware',b:'B — Dimensioned interactive 3D',c:'C — Premium product browser'})[variant];
const tabs=gallery.filter(x=>x.id!=='dashboard-dark');
function imagePath(x){return '/frontend/public'+x.src}
function current(){return gallery.find(x=>x.id===(dark&&selected==='dashboard-light'?'dashboard-dark':selected))}
if(variant==='a')view.innerHTML='<div class="photo"><img src="./hardware-a.webp" alt="Original generated blank laptop hardware mockup"><div class="insert"><img alt="Genuine ERPlus screenshot"></div></div>';
if(variant==='c')view.innerHTML='<div class="browser"><div class="bar"><span class="dots"><i></i><i></i><i></i></span>ERPlus<span style="margin-left:auto">Product workspace</span></div><img alt="Genuine ERPlus screenshot"></div>';
if(variant==='b'){
 const THREE=await import('three');
 const {RoundedBoxGeometry}=await import('/frontend/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js');
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(32,1,1,2000);camera.position.set(320,230,580);camera.lookAt(0,95,0);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;view.append(renderer.domElement);
 const {RoomEnvironment}=await import('/frontend/node_modules/three/examples/jsm/environments/RoomEnvironment.js');
 const environment=new THREE.PMREMGenerator(renderer);scene.environment=environment.fromScene(new RoomEnvironment(),.04).texture;environment.dispose();
 const metal=new THREE.MeshStandardMaterial({color:'#aaaeb2',metalness:.72,roughness:.35}),black=new THREE.MeshStandardMaterial({color:'#111315',roughness:.6}),pad=new THREE.MeshStandardMaterial({color:'#a4a8ab',metalness:.6,roughness:.43});
 function box(w,h,d,x,y,z,material,r=1){const mesh=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,r),material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;return mesh}
 // Units are millimetres: 312.6 x 221.2 x 15.5 closed envelope; 14-inch 16:10 active panel.
 scene.add(box(312.6,12,221.2,0,6,0,metal,3));
 const lid=new THREE.Group();lid.position.set(0,13,-101);lid.rotation.x=-.16;scene.add(lid);
 lid.add(box(312.6,204,3.5,0,102,0,metal,2));lid.add(box(309,201,1,0,102,2,black,2));
 const screenMaterial=new THREE.MeshBasicMaterial({color:'white'}),screen=new THREE.Mesh(new THREE.PlaneGeometry(301.55,188.47),screenMaterial);screen.position.set(0,104,2.6);lid.add(screen);
 const cameraDot=new THREE.Mesh(new THREE.CircleGeometry(1.2,12),new THREE.MeshBasicMaterial({color:0x050505}));cameraDot.position.set(0,200,2.7);lid.add(cameraDot);
 for(const x of [-110,110])scene.add(box(34,5,8,x,13,-99,metal,2));
 for(let row=0;row<5;row++)for(let col=0;col<14;col++)scene.add(box(16.5,1.4,row===0?9:16,-123.5+col*19,12.8,-77+row*18,black,1));
 for(const [x,w]of [[-122,22],[-98,22],[-74,22],[0,119],[74,22],[98,22],[122,22]])scene.add(box(w,1.4,15,x,12.8,13,black,1));
 scene.add(box(119,0.5,65,0,12.3,66,new THREE.MeshStandardMaterial({color:'#85898c',metalness:.6,roughness:.4}),2));scene.add(box(117,0.5,63,0,12.6,66,pad,2));
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(1100,900),new THREE.ShadowMaterial({opacity:.14}));floor.rotation.x=-Math.PI/2;floor.position.y=-.1;floor.receiveShadow=true;scene.add(floor);
 scene.add(new THREE.HemisphereLight(0xffffff,0x77776c,2.4));const key=new THREE.DirectionalLight(0xffffff,3.5);key.position.set(-220,450,300);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-350,right:350,top:350,bottom:-350,near:1,far:1200});key.shadow.bias=-.0005;key.shadow.radius=5;scene.add(key);
 const fill=new THREE.DirectionalLight(0xe7ede9,1);fill.position.set(350,200,-100);scene.add(fill);
 const loader=new THREE.TextureLoader();let texture;
 function render(){const w=view.clientWidth,h=innerWidth<700?300:520;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera)}
 update3D=()=>loader.load(imagePath(current()),t=>{texture?.dispose();texture=t;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());screenMaterial.map=t;screenMaterial.needsUpdate=true;render()});
 renderer.domElement.addEventListener('pointermove',e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=renderer.domElement.getBoundingClientRect();camera.position.x=320+(e.clientX-r.left-r.width/2)*.22;camera.lookAt(0,95,0);render()});window.addEventListener('resize',render);render();
}
function show(){if(update3D)update3D();else view.querySelector(variant==='a'?'.insert img':'.browser img').src=imagePath(current());document.querySelector('#caption').textContent=current().caption.en;for(const b of document.querySelectorAll('#tabs button'))b.setAttribute('aria-pressed',String(b.dataset.id===selected))}
for(const x of tabs){const b=document.createElement('button');b.textContent=x.label.en;b.dataset.id=x.id;b.onclick=()=>{selected=x.id;show()};document.querySelector('#tabs').append(b)}
document.querySelector('#theme').onclick=()=>{dark=!dark;document.body.classList.toggle('dark',dark);show()};show();
