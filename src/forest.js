const forest=(()=>{
 const T=k0, $=id=>document.getElementById(id), clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), dist=o=>Math.hypot(o.x-k.x,o.z-k.z), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const story={fire:'На обороте мой почерк: «Не беги. Он слышит шаги».',claw:'Это не шерсть. Такие же нитки торчат из моего рукава.',fall:'На рукояти четыре зарубки. Одна ещё светлая.',hang:'На бирке выбит номер моей машины.'};
 const names={fire:'Кострище',claw:'Следы когтей',fall:'Поваленная сосна',hang:'Бирка',car:'Машина',map:'Карта у костра'};
 const points=[cn,...hs];cn.id='map';Fn.id='car';
 const save=(key,v)=>Pp('nf4_'+key,String(v)), get=(key,v)=>Ip('nf4_'+key,v);
 let motion=get('steady',reduced?'1':'0')==='1',guide=get('guide','1')==='1';
 const steady=$('steady'),nav=$('guide');steady.checked=motion;nav.checked=guide;
 steady.onchange=()=>{motion=steady.checked;save('steady',+motion)};nav.onchange=()=>{guide=nav.checked;save('guide',+guide)};
 function glowTexture(){let c=document.createElement('canvas');c.width=c.height=128;let ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);for(const [f,a] of [[0,1],[.065,.84],[.17,.4],[.4,.14],[.75,.036],[1,0]])g.addColorStop(f,`rgba(255,255,255,${a})`);ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new T.CanvasTexture(c)}
 const texture=glowTexture();
 const groups=[],detail={canopy:32,grass:19,cover:18,bush:28,fern:21,leafcard:32,rock:30,trunk:46};
 be.traverse(m=>{if(m.isInstancedMesh&&detail[m.name]&&m.boundingSphere)groups.push(m)});
 const bark=KA.map(g=>{let proxy=g.clone(),idx=[],rings=[0,1,3,6,9];for(let n=1;n<rings.length;n++)for(let j=0;j<12;j+=2){let x=13*rings[n-1]+j,y=13*rings[n]+j;idx.push(x,y,x+2,x+2,y,y+2)}proxy.setIndex(idx);return proxy});
 for(let m of groups)if(m.name==='trunk')m.userData.bark=KA.indexOf(m.geometry);
 let lodX=-1e5,lodZ=0,lodTier='';
 function cull(){if(lodTier===On&&Math.abs(k.x-lodX)+Math.abs(k.z-lodZ)<1.5)return;lodX=k.x;lodZ=k.z;lodTier=On;
   let mult=On==='min'?.63:On==='low'?.85:On==='mid'?1.08:1.25;
   for(const obj of groups){let b=obj.boundingSphere,d=Math.hypot(k.x-b.center.x,k.z-b.center.z);obj.visible=d-b.radius<detail[obj.name]*mult;
   if(obj.name==='trunk'&&obj.userData.bark>=0){let i=obj.userData.bark,edge=d-b.radius,cut=On==='low'||On==='min'?6:15;obj.geometry=edge>cut*mult+(obj.geometry===bark[i]?-2:1)?bark[i]:KA[i]}
   if(obj.name==='canopy')obj.geometry=(On==='min'||On==='low'||d>26*mult?QA:Xv)[obj.userData.vi]}
 }
 const softSpot=halo(yi.fire,0,.35,0,1.2,.55,0xff5222,.95);
 const ribbons=[];for(const [j,o] of points.entries()){
 let a=new T.Group(),mat=new T.MeshBasicMaterial({color:j?0xd3b67e:0xc86337}),rod=new T.Mesh(new T.CylinderGeometry(.015,.02,.77,5),new T.MeshBasicMaterial({color:0x594330}));rod.position.y=.385;a.add(rod);let flag=new T.Mesh(new T.PlaneGeometry(.27,.105),mat);mat.side=T.DoubleSide;flag.position.set(.13,.67,0);a.add(flag);o.mesh.add(a);ribbons.push([a,flag]);}
 
 function halo(root,x,y,z,w,h,color,alpha,flat=false){let props={map:texture,transparent:true,opacity:alpha,blending:T.AdditiveBlending,depthWrite:false,color,toneMapped:false};let obj=flat?new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(props)):new T.Sprite(new T.SpriteMaterial(props));if(flat)obj.rotation.x=-Math.PI/2;else obj.scale.set(w,h,1);obj.position.set(x,y,z);root.add(obj);return obj}
 const ash=halo(yi.fire,0,.37,0,2.7,2.9,0xff702b,.7),coal=halo(yi.fire,0,.028,0,6.6,6.6,0xff722a,.9,true);
 const rearMat=Ir.clone();rearMat.emissive.setHex(0xff3014);rearMat.color.setHex(0x8b2111);Oa.children.forEach(o=>{if(o.material===Ir&&o.position.z<0)o.material=rearMat});
 const lamps=[];for(const x of [-.64,.64]){lamps.push(halo(Oa,x,1.1,-2.46,2.5,2.3,0xff3924,.82),halo(Oa,x,1.1,-2.48,3.6,.18,0xff5634,.5),halo(Oa,x,.022,-2.85,3.8,4.5,0xff3218,.8,true))}
 const flecks=new T.BufferGeometry(),sparks=new T.BufferAttribute(new Float32Array(3*32),3);flecks.setAttribute('position',sparks);const particles=new T.Points(flecks,new T.PointsMaterial({map:texture,transparent:true,blending:T.AdditiveBlending,color:0xffb369,depthWrite:false,size:.145,toneMapped:false}));particles.frustumCulled=false;yi.fire.add(particles);
 const reflect=points.map(o=>halo(o.mesh,0,.22,0,.48,.48,0xffdf9e,.85));
 const mist=[];for(let j=0;j<8;j++)mist.push(halo(be,0,0,0,18+4*(j%3),2.1+(j%4)*.6,0x98c2cd,.18));
 const lightSky=new T.Mesh(new T.SphereGeometry(1,36,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{haze:{value:be.fog.color},dusk:{value:1}},vertexShader:`varying vec3 vDir; void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vDir; uniform vec3 haze;uniform float dusk;void main(){vec3 d=normalize(vDir);float y=smoothstep(.0,.85,d.y); vec3 col=mix(haze,vec3(.002,.006,.013)*dusk,y);float w=distance(d,normalize(vec3(-.37,.39,-.78)));col+=vec3(.63,.79,.85)*(1.-smoothstep(.041,.044,w)+.16*exp(-w*9.)+.025*exp(-w*2.));gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}));lightSky.renderOrder=-100;au.add(lightSky);
 const rainGeo=new T.BufferGeometry(),drops=new T.BufferAttribute(new Float32Array(6*310),3);rainGeo.setAttribute('position',drops);const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xb2d7e6,transparent:true,opacity:.18,depthWrite:false}));rain.frustumCulled=false;be.add(rain);
 const rnd=Array.from({length:310},()=>[Math.random()-.5,Math.random(),Math.random()-.5]);
 let clock=0,beat=0,alert=0,panic=0,oldState='',hunts=0,escapes=0,trail=[],walked=0,prevX,prevZ,marked=null,phase='',hidden=0,safe=0,attempt='',lastSwap=0,loss=0,manual=false,ended=false;
 function paint(dt,t,menu){
   cull();clock+=dt;const now=clock,low=On==='min',mid=On==='low',f=ne.fire;
   lightSky.scale.setScalar(Oe.far*.96);lightSky.material.uniforms.dusk.value=menu?3:1;be.background.copy(be.fog.color);
   let warm=.7+.15*Math.sin(7*now)+.075*Math.sin(now*16.5);ash.material.opacity=warm;coal.material.opacity=warm+.16;Jv.emissiveIntensity=warm*2.2;
   particles.visible=!low&&dist(f)<23;if(particles.visible){for(let j=0;j<sparks.count;j++){let h=(now*(.28+.04*(j%5))+j*.618)%1,r=.07+.32*h;sparks.setXYZ(j,Math.cos(j*7.1+now*1.7)*r+h*h*.45,.15+h*1.68,Math.sin(j*5+now)*r)}sparks.needsUpdate=true}
   const rescue=Js===4,lamp=menu?.82+.12*Math.sin(now*2):rescue?.3+.8*Math.pow(.5+.5*Math.cos(now*4.5),2):.12;
   rearMat.emissiveIntensity=lamp*2.1;lamps.forEach((m,j)=>{m.visible=dist(Fn)<31;m.material.opacity=lamp*(j%3===1?.6:.95)});
   for(let j=0;j<points.length;j++){const o=points[j],sp=reflect[j],d=dist(o);ribbons[j][0].visible=!o.taken&&!menu&&d<21;ribbons[j][0].rotation.y=k.yaw-o.mesh.rotation.y;ribbons[j][1].rotation.z=-.18+.11*Math.sin(now*3+j);sp.position.y=.69;sp.visible=!menu&&!o.taken&&d<16&&(d<4||mM>.2);if(!sp.visible)continue;let facing=(-(o.x-k.x)*Math.sin(k.yaw)-(o.z-k.z)*Math.cos(k.yaw))/(d||1);sp.material.opacity=(.42+.45*Math.pow(.5+.5*Math.sin(now*3.7+j),4))*clamp((16-d)/6)*(d<4?1:clamp((facing-.89)*12));sp.scale.setScalar(.27+.029*d)}
   mist.forEach((m,j)=>{m.visible=!low&&j<(mid?5:8);if(!m.visible)return;let a=j*2.4,r=9+(j%3)*4;m.position.set(k.x+r*Math.sin(a)+2*Math.sin(now*.1+j),.6+.25*Math.cos(now*.17+j),k.z+r*Math.cos(a));m.material.opacity=(menu?.33:.165)+.055*Math.sin(now*.24+j)});
   rain.visible=!low&&!motion;if(rain.visible){let count=mid?110:menu?310:210;rainGeo.setDrawRange(0,count*2);rain.position.set(k.x,0,k.z);rain.material.opacity=menu?.22:.12;for(let j=0;j<count;j++){let [x,y,z]=rnd[j],h=((y+1-(now*(.84+j%4*.07)%1))%1)*8;drops.setXYZ(j*2,x*15-h*.08,h,z*15);drops.setXYZ(j*2+1,x*15-h*.08-.014,h+.17,z*15)}drops.needsUpdate=true}
 }
 function lobby(dt,t){let v=innerHeight>innerWidth,m=motion?0:Math.sin(t*.13);k.x=(v?3.03:3.4)+.27*m;k.z=(v?3.75:4.8)+.16*m;k.yaw=Math.atan2(k.x,-(9.55-k.z))+.018*m;k.pitch=v?-.35:-.038;ls.position.set(k.x,v?1.62:1.48,k.z);ls.rotation.set(0,k.yaw,0);Oe.rotation.set(k.pitch,0,0);au.position.set(k.x,0,k.z);su.intensity=2.1;iu.intensity=2.7;Ml.intensity=2.3;be.fog.density=.052;be.fog.color.setHex(0x536f78);Sn.intensity=2.2;Ag.intensity=.3;ii.visible=false;paint(dt,t,true);Ze.render(be,Oe);lp(t)}
 function goal(){if(Js===4)return Fn;if(!cn.taken)return cn;if(marked&&!marked.taken)return marked;return hs.reduce((a,b)=>b.taken?a:!a||dist(b)<dist(a)?b:a,null)||Fn}
 function time(seconds){return dl(Math.floor(seconds/60))+':'+dl(Math.floor(seconds%60))}
 function reset(){
  if(ui)$s(false);Sl();Object.assign(k,Pa);k.yaw=Math.atan2(k.x-cn.x,k.z-cn.z);k.pitch=-.185;be.fog.color.setHex(0x304750);be.fog.density=me.fog;su.intensity=1.1;iu.intensity=1.1;Ml.intensity=.42;ls.position.set(k.x,wp,k.z);Oe.rotation.set(k.pitch,0,0);ls.rotation.set(0,k.yaw,0);
  trail=[{x:k.x,z:k.z}];prevX=k.x;prevZ=k.z;walked=hunts=escapes=alert=panic=beat=safe=hidden=loss=0;marked=null;ended=false;oldState=phase='';attempt=Vi;manual=false;lastSwap=0;sp=true;X0=0;Xh=0;Na.classList.remove('on');document.body.classList.remove('endrun','chase');$('signal').style.opacity=0;$('danger').textContent='';$('mapBtn').hidden=true;wn.classList.remove('go');wv.classList.remove('on');$('trailHUD').style.opacity=0;UR(performance.now());
 }
 function pickup(o){if(o===cn){Kh(ke==='touch'?'Карта найдена · нажми «Карта»':mt.on?'Карта найдена · Y':'Карта найдена · M',3.2);Ap('Крестами отмечены четыре места. Кто-то уже прошёл этот путь.',4);$('mapBtn').hidden=false;return}
  if(o===marked)marked=null;Ap(story[o.id],4.5);if(Js===4){Kh('Все улики собраны · к красным огням',4);safe=0;loss=0;if(Vi==='mon'&&G.state==='stalk')G.wake=.74}
 }
 function finish(win){if(ended)return;ended=true;if(ui)$s(false);Sl();Nr();Cs(false);document.body.classList.add('endrun');$('signal').style.opacity=0;const sec=Math.max(0,(performance.now()-hu)/1e3),key='record_'+(attempt===Vi?Vi:'mixed'),old=+get(key,0),record=win&&(!old||sec<old);if(record)save(key,sec);let box=$(win?'reportWin':'reportDead');box.replaceChildren();let add=(txt,tag)=>{let el=document.createElement(tag||'div');el.textContent=txt;box.append(el)};
  add(`${time(sec)}  ·  ${Math.round(walked)} м  ·  улики ${Js}/4`);if(Vi==='mon')add(`Погони: ${hunts}  /  Отрывы: ${escapes}`);
  if(win){add(record?'Лучшее время  ·  '+time(sec):'Рекорд  ·  '+time(old),'b');add(Vi==='mon'?'На записи с задней камеры кто-то сидит рядом.':'К рассвету лес остался позади.','p')}else add(k.battery<.1?'Меняй батарею в укрытии. Начать можно при 25% заряда.':'Зажми узкий луч и удерживай его на преследователе. Или спрячься в кустах сидя.','p');
 }
 function hide(dt){if(Vi!=='mon'||!Js)return false;const d=dist(G),cover=Zs>.76&&k.surface==='bush'&&Math.hypot(k.vx,k.vz)<.5&&!jh&&d>4.4;hidden=cover?Math.min(3,hidden+dt):0;safe=Math.max(0,safe-dt);if(hidden>.32){if(G.state==='hunt'){if(hidden>=1.9){Hh(false,15,19);Nn.length=0;safe=3.6;Kh('След потерян',2)}else {G.vel*=.88;wr(dt,clock);return true}}else if(G.state==='stalk'){G.wake=0;G.vel*=.8;wr(dt,clock);return true}}return false}
 function advance(dt){if(Vi!=='mon'||!Js)return;let d=dist(G);if(G.state==='stalk'&&safe<=0&&hidden<.2){if(d>22&&G.t>5){Hh(false,12,17);return}if(Js>=4&&G.t>3)G.wake+=dt*.62;else if(Js>=2&&d<13&&!Ks&&Math.hypot(k.vx,k.vz)>1.2)G.wake+=dt*.13*(Js-1)}
 if(G.state==='hunt'){if(oldState!=='hunt'){hunts++;loss=0;Kh('Он рядом · удерживай узкий луч',2.3)}if(d>19||d>11&&Ks&&!_M(k.x,k.z,G.x,G.z))loss+=dt;else loss=0;if(loss>3.1){Hh(false,13,18);safe=3;Nn.length=0;Kh('Погоня стихла',2)}}
 if(oldState==='hunt'&&G.state==='stalk'){escapes++;safe=Math.max(safe,2.5);Nn.length=0}oldState=G.state;
 }
 function tick(dt,t){paint(dt,t,false);advance(dt);let dx=k.x-prevX,dz=k.z-prevZ,d=Math.hypot(dx,dz);if(d<1)walked+=d;prevX=k.x;prevZ=k.z;if(dist(trail[trail.length-1])>1.25){trail.push({x:k.x,z:k.z});if(trail.length>680)trail.shift()}
 let active=Vi==='mon'&&G.state!=='off',hunt=active&&G.state==='hunt',f=active?clamp((16-dist(G))/12):0;alert+=( (hunt?.56+.44*f:f*.55)-alert)*Math.min(1,dt*5);if(!motion&&alert>.1){Oe.rotation.z+=.005*alert*Math.sin(t*15)}
 if(Ie.active&&ke==='touch'){let r=Math.min(innerWidth*.16,78);$('joystick').style.transform=`translate(${Ie.ox}px,${Ie.oy}px)`;$('thumb').style.transform=`translate(${Ie.x*r*.74}px,${Ie.y*r*.74}px)`;$('joystick').style.opacity=.9}else $('joystick').style.opacity=0;
 beat-=dt;if(beat>0)return;beat=.069;const g=goal(),a=Math.atan2(g.x-k.x,k.z-g.z)+k.yaw,angle=Math.atan2(Math.sin(a),Math.cos(a));
 $('trailHUD').style.opacity=guide||Js===4?1:0;$('needle').style.transform=`rotate(${angle}rad)`;$('route').textContent=names[g.id];$('meters').textContent=Math.round(dist(g))+' м';$('signal').style.opacity=(motion?.48:.8+.18*Math.sin(t*8))*alert;
 document.body.classList.toggle('chase',hunt);const danger=$('danger');danger.textContent=hidden>.32?'В укрытии':hunt?(G.litHunt>.03?'Держи луч':'Погоня'):safe>0?'След потерян':active&&G.wake>.52?'Он слышит шаги':Ks?'Тихий шаг':'';
 $('brace').style.transform=`scaleX(${hunt?clamp(G.litHunt/2.1):0})`;
 $('chargeFill').style.transform=`scaleX(${k.battery})`;$('chargeFill').style.background=k.battery<=.25?'#ff9b64':'#e9e4c8';
 $('mapBtn').hidden=!cn.taken;$('swapSec').textContent=Mn.active?Math.ceil(UM-Mn.t)+' с':'';
 if(k.battery<=.25&&k.battery>0&&!lastSwap&&!Mn.active){lastSwap=1;Kh(ke==='touch'?'Мало заряда · держи кнопку батареи':'Мало заряда · удерживай '+(mt.on?'LB':'R'),2.5)}if(k.battery>.25)lastSwap=0;
 if(wn.classList.contains('on')){let action=Ar?'Уехать':eM()?'Карта':'Взять';$('useText').textContent=action;wn.ariaLabel=action}if(mt.on&&Xe.classList.contains('on'))Xe.textContent=Xe.textContent.replace(/^E /,'A ');
 }
 function map(){if(!ui)return;const w=Tr.clientWidth,h=Tr.clientHeight;if(!w||!h)return;const px=Math.min(devicePixelRatio,2),ctx=Tr.getContext('2d');if(Tr.width!==Math.round(w*px)||Tr.height!==Math.round(h*px)){Tr.width=Math.round(w*px);Tr.height=Math.round(h*px)}ctx.setTransform(px,0,0,px,0,0);ctx.clearRect(0,0,w,h);const scale=Math.min(w,h)/222,X=x=>w/2+x*scale,Z=z=>h/2+(z-4)*scale,c='#392f21',red='#8d2c1f',g=goal();
 const line=(x,y,X,Y)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()};ctx.lineWidth=.65;ctx.strokeStyle='#3f301b38';for(let j=-100;j<=100;j+=20){line(X(j),0,X(j),h);line(0,Z(j),w,Z(j))}ctx.fillStyle='#45341d44';for(let v of Gh)ctx.fillRect(X(v.x),Z(v.z),1.3,1.3);ctx.strokeStyle='#392b1f85';ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(X(0),Z(4),ni*scale,0,ce);ctx.stroke();ctx.setLineDash([]);
 ctx.lineWidth=1.6;ctx.beginPath();trail.forEach((o,j)=>j?ctx.lineTo(X(o.x),Z(o.z)):ctx.moveTo(X(o.x),Z(o.z)));ctx.strokeStyle='#334f4b';ctx.stroke();ctx.strokeStyle=red;ctx.setLineDash([3,4]);line(X(k.x),Z(k.z),X(g.x),Z(g.z));ctx.setLineDash([]);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 12px monospace';ctx.fillStyle=c;ctx.fillText('С ↑',w/2,9);
 for(let [j,o] of [...hs,Fn].entries()){let x=X(o.x),z=Z(o.z);ctx.lineWidth=1.5;ctx.strokeStyle=o===g?red:c;ctx.fillStyle=o.taken?'#776d50':o===g?red:c;ctx.beginPath();ctx.arc(x,z,9,0,ce);ctx.fill();if(g===o){ctx.beginPath();ctx.arc(x,z,12,0,ce);ctx.stroke()}ctx.fillStyle='#fff1c7';ctx.fillText(o===Fn?'А':o.taken?'✓':j+1,x,z+.6)}
 ctx.save();ctx.translate(X(k.x),Z(k.z));ctx.rotate(-k.yaw);ctx.fillStyle='#134e59';ctx.strokeStyle='#ffeecc';ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(6,7);ctx.lineTo(0,4);ctx.lineTo(-6,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();$('mapTitle').textContent=(g===Fn?'А':hs.indexOf(g)+1)+' · '+names[g.id]+' / '+Math.round(dist(g))+' м';$('mapHint').textContent=Js===4?'А — машина  ·  возвращайся':ke==='touch'?'Коснись номера для выбора цели':'Цель: 1–4  ·  Q — следующая';
 }
 function choose(o){if(!o||o.taken)return;marked=o;map()}
 function next(){let arr=hs.filter(o=>!o.taken);if(arr.length)choose(arr[(arr.indexOf(goal())+1)%arr.length])}
 Tr.addEventListener('pointerdown',e=>{if(!ui||Wi())return;const r=Tr.getBoundingClientRect(),s=Math.min(r.width,r.height)/222;const p=hs.filter(o=>!o.taken).map(o=>({o,d:Math.hypot(e.clientX-r.left-r.width/2-o.x*s,e.clientY-r.top-r.height/2-(o.z-4)*s)})).sort((a,b)=>a.d-b.d)[0];if(p&&p.d<22){e.stopPropagation();e.preventDefault();choose(p.o)}});
 Is($('mapBtn'),()=>$s());Is($('nextMark'),next);Is($('closeMap'),()=>$s(false));
 addEventListener('keydown',e=>{if(!Je||Pe)return;if((gn||sn&&Qh)&&e.code==='Enter'&&!e.repeat){Dg();return}if(!ui)return;if(e.code==='KeyQ')next();if(/^Digit[1-4]$/.test(e.code))choose(hs[+e.code.slice(-1)-1]);if(!['KeyM','Escape','KeyP'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation()}},true);
 function mode(){if(Je&&Vi!==attempt)attempt='mixed';hidden=safe=0;oldState='';Nn.length=0;Yh=false}
 return {tick,reset,lobby,finish,pickup,map,hide,mode,next,get steady(){return motion},get trail(){return trail},get target(){return goal()},get hunts(){return hunts},get escapes(){return escapes}};
})();
