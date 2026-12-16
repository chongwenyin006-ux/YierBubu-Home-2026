import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import stickers from './stickers.js';
import './living3d.css';

export function mountLiving3D(root){
 root.innerHTML='<main class="l3-shell"><header class="l3-header"><a href="?">⌂ 回家</a><div><strong>一二布布之家</strong><small> · 森系原木客厅</small></div><button data-cmd="camera">自由视角</button><button data-cmd="reset">复位</button></header><div class="l3-stage" tabindex="0" aria-label="3D客厅"><div class="l3-actors"></div><div class="l3-tip" role="status">点击家具互动 · WASD 移动</div></div><footer class="l3-dock"><button data-cmd="tv">电视</button><button data-cmd="lamp">主灯</button><button data-cmd="curtain">窗帘</button><button data-cmd="sit">坐沙发</button><button data-cmd="tea">喝茶</button><button data-cmd="hug">抱抱</button><button data-cmd="night">日夜</button><button data-cmd="switch">切换角色</button></footer></main>';
 const stage=root.querySelector('.l3-stage'), layer=root.querySelector('.l3-actors'), tip=root.querySelector('.l3-tip');
 let renderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});}catch(e){tip.textContent='当前浏览器无法启用 WebGL，请打开硬件加速或返回原版。';return;}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
 stage.prepend(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color('#d4dddc');
 const camera=new THREE.PerspectiveCamera(42,1,.1,80);camera.position.set(0,5.0,13.8);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.6,-1.0);controls.enableDamping=true;controls.enableRotate=false;controls.enablePan=false;controls.minDistance=7;controls.maxDistance=19;controls.minPolarAngle=.62;controls.maxPolarAngle=1.3;controls.minAzimuthAngle=-.65;controls.maxAzimuthAngle=.65;controls.update();
 const hemi=new THREE.HemisphereLight(0xf2f7ff,0xc0a184,2.0);scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xffe2b4,2.7);sun.position.set(-5,8,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.2,far:30});sun.shadow.normalBias=.035;scene.add(sun);
 const fill=new THREE.DirectionalLight(0xe7eeff,.6);fill.position.set(4,5,8);scene.add(fill);
 const mat=(c,r=.8,extra={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,...extra});
 const texture=(kind)=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');let seed=12;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 x.fillStyle=kind==='wood'?'#b58c63':'#e1d6c1';x.fillRect(0,0,512,512);
 if(kind==='wood'){for(let i=0;i<12;i++){const y=i*43;x.fillStyle=['#bc986e','#c5a47e','#b48b63','#d1ad87'][i%4];x.fillRect(0,y,512,42);x.fillStyle='#795838';x.fillRect(0,y,512,1.2);for(let j=0;j<65;j++){let yy=y+rand()*42;x.strokeStyle='rgba(87,55,32,'+(rand()*.15)+')';x.beginPath();x.moveTo(0,yy);x.bezierCurveTo(150,yy+rand()*4,360,yy-rand()*4,512,yy);x.stroke();}x.fillRect((i*173)%512,y,1.5,42);}}
 else{for(let i=0;i<18000;i++){x.fillStyle=rand()>.5?'#ffffff20':'#69503c16';x.fillRect(rand()*512,rand()*512,1+rand()*2,1);}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;};
 const woodMap=texture('wood'),floorMap=woodMap.clone();floorMap.repeat.set(3,3);floorMap.needsUpdate=true;const clothMap=texture('cloth');
 const oak=mat('#d4ad82',.7,{map:woodMap}),darkOak=mat('#946a44',.72,{map:woodMap}),floorM=mat('#e0ba8c',.82,{map:floorMap}),wall=mat('#eee6d7'),trim=mat('#a88057'),cream=mat('#eee4d2',.98,{map:clothMap}),sage=mat('#81926b',.95,{map:clothMap}),linen=mat('#d8c9ad',.95,{map:clothMap}),dark=mat('#252b2a',.45),ceramic=mat('#f0e9d7',.28),metal=mat('#af9361',.35,{metalness:.55});
 const targets=[], obstacles=[];let groups={};const group=(id)=>{const g=new THREE.Group();g.userData.id=id;scene.add(g);groups[id]=g;return g;};
 function box(parent,w,h,d,x,y,z,m,r=0){const geo=r?new RoundedBoxGeometry(w,h,d,3,r):new THREE.BoxGeometry(w,h,d);const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function cyl(parent,rt,rb,h,x,y,z,m,n=40){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function sphere(parent,x,y,z,rx,ry,rz,m){const o=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),m);o.position.set(x,y,z);o.scale.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function hit(g,cmd){g.userData.cmd=cmd;targets.push(g);}
 function block(x1,x2,z1,z2){obstacles.push({x1,x2,z1,z2});}
 const room=group('architecture');
 const floor=box(room,13,.20,9.4,0,-.12,0,floorM);floor.userData.floor=true;targets.push(floor);
 box(room,13,4.8,.20,0,2.4,-4.7,wall);box(room,.2,4.8,9.4,-6.5,2.4,0,wall);
 box(room,.2,4.8,2.8,6.5,2.4,-3.3,wall);box(room,.2,4.8,3.7,6.5,2.4,2.8,wall);
 for(const x of [-6.2,-3.8,1.7,6.2])box(room,.16,4.7,.18,x,2.35,-4.53,trim);
 box(room,13,.18,.24,0,4.56,-4.48,trim);box(room,13,.12,.22,0,.08,-4.48,trim);
 for(const x of [-5.9,0,5.9])box(room,.19,.24,8.6,x,4.76,-.3,oak);
 // Wide shoji window, external garden rendered in 3D.
 const win=group('window');const skyMat=mat('#b5d5db',1,{emissive:'#9abcc6',emissiveIntensity:.35});
 box(win,4.8,3.25,.05,-3.6,2.55,-4.48,skyMat);
 const garden=group('garden-view');const leafy=mat('#839a61'),leaf2=mat('#a5b982'),trunk=mat('#8d664a');
 for(let i=0;i<7;i++){let xx=-5.5+i*.63;box(garden,.12,1.9,.08,xx,1.7,-4.40,trunk);sphere(garden,xx,2.62+Math.sin(i)*.3,-4.37,.52,.8,.13,i%2?leafy:leaf2);}
 box(garden,4.75,.42,.06,-3.6,1.14,-4.35,mat('#9caa73'));for(const x of [-6,-4.4,-2.8,-1.2])box(win,.075,3.35,.16,x,2.55,-4.25,darkOak);
 for(const y of [.91,2.5,4.18])box(win,4.9,.075,.16,-3.6,y,-4.25,darkOak);
 const curtain=group('curtains');let leftCurtain=new THREE.Group(),rightCurtain=new THREE.Group();curtain.add(leftCurtain,rightCurtain);
 for(let i=0;i<20;i++){let offset=(i-9.5)*.125;let shade=i%2?mat('#e3d8c3',.95):linen;box(leftCurtain,.15,3.4,.14,offset,2.55,-4.0,shade,.05);box(rightCurtain,.15,3.4,.14,offset,2.55,-4.0,shade,.05);}
 box(room,5.2,.07,.09,-3.6,4.34,-3.98,darkOak);hit(curtain,'curtain');hit(win,'curtain');
 // Living room floor covering and sofa: cushion meshes, seams, wood frame.
 const rug=group('rug');box(rug,8.8,.055,5.25,-.25,.025,.7,linen,.025);box(rug,8.5,.025,4.95,-.25,.059,.7,mat('#e9deca',1,{map:clothMap}),.012);hit(rug,'floor');
 const sofa=group('sofa');sofa.position.set(-3.45,0,-1.15);
 box(sofa,4.4,.22,1.72,0,.22,0,darkOak,.08);box(sofa,4.35,.40,1.66,0,.53,0,cream,.13);
 box(sofa,4.28,.92,.36,0,1.10,-.66,cream,.13);
 for(let i=0;i<3;i++){box(sofa,1.15,.27,1.25,(i-1)*1.2,.83,.11,cream,.14);box(sofa,1.13,.72,.27,(i-1)*1.2,1.24,-.43,cream,.13);}
 for(const x of [-2,2]){box(sofa,.42,.81,1.65,x,.86,0,cream,.17);for(const z of [-.58,.58])box(sofa,.15,.23,.16,x,.11,z,darkOak,.03);}
 const pillow1=box(sofa,.69,.65,.21,-1.16,1.25,-.26,sage,.13);pillow1.rotation.z=-.16;const pillow2=box(sofa,.64,.62,.24,1.28,1.22,-.24,linen,.13);pillow2.rotation.z=.13;
 hit(sofa,'sit');block(-5.8,-1.15,-2.1,-.1);
 // TV, console and independent animated display.
 const cabinet=group('cabinet');box(cabinet,4.8,.69,.73,2.5,.47,-3.75,oak,.045);
 for(let i=0;i<3;i++){box(cabinet,1.45,.55,.055,1+i*1.5,.48,-3.35,darkOak,.025);box(cabinet,.27,.035,.065,1+i*1.5,.62,-3.29,metal,.01);}
 for(const x of [.35,4.65])for(const z of [-4,-3.5])box(cabinet,.13,.17,.13,x,.10,z,darkOak,.025);
 hit(cabinet,'cabinet');block(.05,4.95,-4.2,-3.28);
 const tv=group('tv');box(tv,3.7,2.10,.13,2.5,2.02,-4.13,dark,.055);
 const screenCanvas=document.createElement('canvas');screenCanvas.width=640;screenCanvas.height=360;const tc=screenCanvas.getContext('2d');const tvTex=new THREE.CanvasTexture(screenCanvas);tvTex.colorSpace=THREE.SRGBColorSpace;
 const display=new THREE.Mesh(new THREE.PlaneGeometry(3.54,1.94),new THREE.MeshBasicMaterial({map:tvTex}));display.position.set(2.5,2.02,-4.049);tv.add(display);hit(tv,'tv');
 const led=box(tv,.07,.035,.04,4.2,.99,-4.04,mat('#9a241d',.4,{emissive:'#af3d22',emissiveIntensity:.6})); 
 const shelf=group('shelf');box(shelf,4.45,.12,.38,2.5,3.65,-4.15,oak,.025);for(let i=0;i<9;i++){let m=mat(['#b5a08a','#76886a','#e1d3b8','#657e87'][i%4]);box(shelf,.15,.33+(i%3)*.10,.24,.6+i*.23,3.89+(i%3)*.05,-4.10,m,.016);}sphere(shelf,4,3.93,-4.12,.17,.24,.17,ceramic);hit(shelf,'book');
 // Table and tea service, separate from rug and sofa.
 const table=group('table');table.position.set(.6,0,.9);const top=cyl(table,1.38,1.38,.14,0,.74,0,oak);top.scale.set(1.38,1,.74);for(const x of [-1.25,1.25])for(const z of [-.56,.56])box(table,.22,.64,.22,x,.35,z,darkOak,.04);hit(table,'tea');block(-1.4,2.6,-.12,1.95);
 const tray=group('tea');cyl(tray,.48,.45,.055,.15,.845,.9,darkOak);
 for(const [x,z] of [[-.04,1.03],[.36,1.04]]){cyl(tray,.13,.10,.20,x,.96,z,ceramic);cyl(tray,.108,.108,.008,x,1.065,z,mat('#b17a39'));}
 sphere(tray,.1,1.05,.66,.23,.22,.19,ceramic);cyl(tray,.09,.11,.05,.1,1.28,.66,ceramic);sphere(tray,.1,1.33,.66,.05,.045,.05,ceramic);hit(tray,'tea');
 // Warm pendant with a real point light, plus a small table lantern.
 const lamp=group('lamp');const glowMat=mat('#fff2d0',.58,{emissive:'#ffd99b',emissiveIntensity:.65});cyl(lamp,.018,.018,.58,0,4.44,-.05,metal);cyl(lamp,.36,.58,.48,0,3.92,-.05,glowMat,32);cyl(lamp,.58,.58,.035,0,3.68,-.05,metal);const point=new THREE.PointLight(0xffd6a2,18,13,2);point.position.set(0,3.52,-.05);scene.add(point);hit(lamp,'lamp');
 const lantern=group('lantern');box(lantern,.52,.66,.52,-5.7,.67,1.4,glowMat,.055);box(lantern,.56,.08,.56,-5.7,1.03,1.4,darkOak,.025);box(lantern,.56,.1,.56,-5.7,.30,1.4,darkOak,.025);for(const x of [-5.94,-5.46])for(const z of [1.16,1.64])box(lantern,.045,.64,.045,x,.67,z,darkOak);const lamp2=new THREE.PointLight(0xffc98a,5,5,2);lamp2.position.set(-5.7,1.1,1.4);scene.add(lamp2);hit(lantern,'lantern');
 const plant=group('plant');cyl(plant,.31,.25,.57,5.5,.30,-2.7,ceramic);for(let i=0;i<7;i++){const a=i*2.4;const stem=box(plant,.035,.76,.035,5.5+Math.cos(a)*.15,.99,-2.7+Math.sin(a)*.15,trunk);stem.rotation.z=Math.cos(a)*.32;const leaf=sphere(plant,5.5+Math.cos(a)*.32,1.30+(i%3)*.19,-2.7+Math.sin(a)*.3,.35,.12,.18,i%2?leafy:leaf2);leaf.rotation.y=a;leaf.rotation.z=.35*Math.sin(a);}hit(plant,'water');block(5.12,5.88,-3.1,-2.25);
 const door=group('door');box(door,.13,3.5,1.86,6.32,1.75,-.05,oak,.035);for(const z of [-.65,0,.65])box(door,.15,2.97,.045,6.22,1.86,z,trim);sphere(door,6.18,1.34,.66,.09,.09,.09,metal);hit(door,'door');
 const state={tv:false,channel:0,light:true,lantern:true,open:true,night:false,free:false,who:0,pose:'idle',cabinet:false};
 const lanternMat=glowMat.clone();lantern.children[0].material=lanternMat;const actors=[{x:-2.7,z:2.6,y:0,tx:-2.7,tz:2.6,el:null},{x:-.3,z:3.6,y:0,tx:-.3,tz:3.6,el:null}];
 actors.forEach((a,i)=>{const el=document.createElement('img');el.className='l3-actor';el.alt=i?'布布':'一二';el.src=stickers[i?'bidle':'yidle'];layer.append(el);a.el=el;});
 let poseUntil=0,steamUntil=0,lastTv=0,waterUntil=0,bookUntil=0;const steam=group('steam');const steamM=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.28,depthWrite:false});for(let i=0;i<5;i++)sphere(steam,.10+i*.015,1.42+i*.08,.66,.035,.065,.035,steamM);steam.visible=false;
 const droplets=group('water-drops');const dropMat=mat('#82bbd0',.28,{transparent:true,opacity:.8});for(let i=0;i<9;i++)sphere(droplets,5.5+(i%3-1)*.17,1.65+Math.floor(i/3)*.17,-2.7+(i%3-1)*.1,.045,.09,.045,dropMat);droplets.visible=false;
 const readingBook=shelf.children[1];
 function say(s){tip.textContent=s;}
 function setActorArt(a,i,kind){const src=stickers[kind]||stickers[(i?'b':'y')+'idle'];if(a.el.getAttribute('src')!==src)a.el.src=src;}
 function stand(){state.pose='idle';poseUntil=0;actors.forEach((a,i)=>{if(a.y>0){a.y=0;a.z=a.tz=.25;}setActorArt(a,i,i?'bidle':'yidle');});}
 function sit(){state.pose='sit';actors.forEach((a,i)=>{a.x=a.tx=-4.0+i*1.12;a.z=a.tz=-.96;a.y=.83;setActorArt(a,i,i?'bidle':'yidle');});say('一起坐沙发');}
 function valid(x,z){return x>-6.05&&x<6.05&&z>-3.95&&z<4.28&&!obstacles.some(b=>x>b.x1-.16&&x<b.x2+.16&&z>b.z1-.16&&z<b.z2+.16);}
 function move(x,z){if(state.pose!=='idle')stand();const a=actors[state.who];x=THREE.MathUtils.clamp(x,-6.0,6.0);z=THREE.MathUtils.clamp(z,-3.9,4.2);if(valid(x,z)){a.tx=x;a.tz=z;}}
 function cmd(c){switch(c){case 'tv':state.tv=!state.tv;lastTv=0;say(state.tv?'电视已开启 · 再点关闭':'电视已关闭');break;case 'channel':if(!state.tv)state.tv=true;state.channel=(state.channel+1)%3;lastTv=0;say('频道 '+(state.channel+1));break;case 'lamp':state.light=!state.light;say(state.light?'主灯已开启':'主灯已关闭');break;case 'lantern':state.lantern=!state.lantern;say(state.lantern?'地灯已开启':'地灯已关闭');break;case 'curtain':state.open=!state.open;say(state.open?'窗帘已打开':'窗帘已关闭');break;case 'sit':sit();break;case 'tea':steamUntil=performance.now()+4500;say('泡了一壶热茶');break;case 'hug':stand();state.pose='hug';poseUntil=performance.now()+3600;actors[0].x=actors[0].tx=-.1;actors[0].z=actors[0].tz=3;actors[1].x=actors[1].tx=1;actors[1].z=actors[1].tz=3;setActorArt(actors[0],0,'hug');say('抱抱 ♡');break;case 'night':state.night=!state.night;say(state.night?'夜晚':'白天');break;case 'switch':state.who=1-state.who;say('现在控制 '+(state.who?'布布':'一二'));break;case 'camera':state.free=!state.free;controls.enableRotate=state.free;controls.enablePan=state.free;root.querySelector('[data-cmd=camera]').textContent=state.free?'固定正面':'自由视角';if(!state.free)cmd('reset');break;case 'reset':camera.position.set(0,5,13.8);controls.target.set(0,1.6,-1);controls.update();break;case 'book':bookUntil=performance.now()+2200;say('从书架取了一本书');break;case 'water':say('给绿植浇水');waterUntil=performance.now()+1800;break;case 'cabinet':state.cabinet=!state.cabinet;for(const i of [1,3,5])if(cabinet.children[i])cabinet.children[i].position.z=state.cabinet?-3.03:-3.35;say(state.cabinet?'柜门打开':'柜门关闭');break;case 'door':location.href='?room=dining';break;}}
 root.querySelectorAll('[data-cmd]').forEach(b=>b.addEventListener('click',()=>cmd(b.dataset.cmd)));
 const channelBtn=document.createElement('button');channelBtn.textContent='换台';channelBtn.onclick=()=>cmd('channel');root.querySelector('.l3-dock').append(channelBtn);
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let down=null;
 renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
 renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>7)return;const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects(targets,true);for(const h of hits){let o=h.object;while(o&&!o.userData.cmd&&!o.userData.floor)o=o.parent;if(!o)continue;if(o.userData.floor||o.userData.cmd==='floor'){move(h.point.x,h.point.z);return;}cmd(o.userData.cmd);return;}});
 const keys=new Set();window.addEventListener('keydown',e=>{if(e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;let k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();keys.add(k);}});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
 const projection=new THREE.Vector3(),head=new THREE.Vector3(),clock=new THREE.Clock();const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(stage);resize();
 function paintTV(t){if(t-lastTv<90&&lastTv!==0)return;lastTv=t;tc.fillStyle=state.tv?'#7bacc2':'#202625';tc.fillRect(0,0,640,360);if(state.tv){const pal=[['#8abacb','#e6eacb','#4f7d70'],['#e1ad7b','#ffe4b3','#8f6250'],['#334a73','#d8ddf1','#253f4a']][state.channel];const grad=tc.createLinearGradient(0,0,0,360);grad.addColorStop(0,pal[0]);grad.addColorStop(1,pal[1]);tc.fillStyle=grad;tc.fillRect(0,0,640,360);tc.fillStyle='#f9edcf';tc.beginPath();tc.arc(490,83,36,0,Math.PI*2);tc.fill();for(let i=0;i<3;i++){tc.fillStyle=pal[2];tc.beginPath();tc.moveTo(0,360);for(let x=0;x<=640;x+=10)tc.lineTo(x,235+i*27+Math.sin(x*.011+i*2+t*.0005)*40);tc.lineTo(640,360);tc.fill();}tc.font='17px sans-serif';tc.fillStyle='white';tc.fillText('CH '+(state.channel+1),18,28);}tvTex.needsUpdate=true;}
 function project(a,i){projection.set(a.x,a.y,a.z).project(camera);head.set(a.x,a.y+1.47,a.z).project(camera);const h=stage.clientHeight;const size=Math.max(55,Math.min(210,Math.abs(head.y-projection.y)*h*.5));a.el.style.left=(projection.x*.5+.5)*100+'%';a.el.style.top=(-projection.y*.5+.5)*100+'%';a.el.style.width=size+'px';a.el.style.height=size+'px';a.el.style.zIndex=String(100+Math.round(a.z*10));a.el.style.display=(state.pose==='hug'&&i===1)||projection.z>1?'none':'block';if(state.pose==='idle'){let moving=Math.hypot(a.tx-a.x,a.tz-a.z)>.025;setActorArt(a,i,(i?'b':'y')+(moving?'walk':'idle'));}}
 function frame(t){const dt=Math.min(clock.getDelta(),.05);if(keys.size){if(state.pose!=='idle')stand();const a=actors[state.who];let dx=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0),dz=(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0);if(dx||dz){let n=Math.hypot(dx,dz);move(a.x+dx/n*3.2*dt,a.z+dz/n*3.2*dt);}}for(const a of actors){let dx=a.tx-a.x,dz=a.tz-a.z,len=Math.hypot(dx,dz);if(len>.015){let s=Math.min(1,dt*3.2/len);let nx=a.x+dx*s,nz=a.z+dz*s;if(valid(nx,nz)){a.x=nx;a.z=nz;}else{a.tx=a.x;a.tz=a.z;}}}if(poseUntil&&t>poseUntil)stand();
 leftCurtain.position.x=THREE.MathUtils.lerp(leftCurtain.position.x,state.open?-5.76:-4.8,.10);rightCurtain.position.x=THREE.MathUtils.lerp(rightCurtain.position.x,state.open?-1.44:-2.4,.10);leftCurtain.scale.x=rightCurtain.scale.x=THREE.MathUtils.lerp(leftCurtain.scale.x,state.open?.20:1,.10);
 point.intensity=state.light?18:0;glowMat.emissiveIntensity=state.light?.75:0;lamp2.intensity=state.lantern?5:0;lanternMat.emissiveIntensity=state.lantern?.75:0;sun.intensity=state.night?.12:2.7;hemi.intensity=state.night?.65:2;skyMat.color.set(state.night?'#30425d':'#b5d5db');skyMat.emissiveIntensity=state.night?.05:.35;led.material.emissive.set(state.tv?'#54be6c':'#af3d22');steam.visible=t<steamUntil;if(steam.visible){steam.position.y=.04*Math.sin(t*.005);steamM.opacity=.20+.08*Math.sin(t*.004);}droplets.visible=t<waterUntil;if(droplets.visible)droplets.position.y=-((t*.001)%1)*.72;readingBook.position.z=THREE.MathUtils.lerp(readingBook.position.z,t<bookUntil?-3.81:-4.10,.12);paintTV(t);controls.update();renderer.render(scene,camera);actors.forEach(project);requestAnimationFrame(frame);}
 requestAnimationFrame(frame);
}
