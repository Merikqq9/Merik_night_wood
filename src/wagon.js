Oa.clear();{
const bins=new Map(),mat=(color,roughness=.65,metalness=.15)=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide}),paint=mat(0x485957,.37,.31),trim=mat(0x141619),rubber=mat(0x101113,.96,0),chrome=mat(0x949c9a,.36,.55),glass=mat(0x101a20,.16,.5),lens=mat(0x65100b),bone=mat(0xc1c2ac),pi=Math.PI;
rearMat.side=T.DoubleSide;glass.emissive.setHex(0x091418);
function put(m,g,x=0,y=0,z=0,a=0,b=0,c=0){if(!bins.has(m))bins.set(m,[]);g.rotateX(a).rotateY(b).rotateZ(c).translate(x,y,z);bins.get(m).push(g)}
function box(m,x,y,z,w,h,l,...rot){put(m,new T.BoxGeometry(w,h,l),x,y,z,...rot)}
function panel(m,...p){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();put(m,g)}
function skin(m,rows){let last;for(let [y,w,r,f,c] of rows){let ring=[[-w+c,y,r],[w-c,y,r],[w,y,r+c],[w,y,f-c],[w-c,y,f],[-w+c,y,f],[-w,y,f-c],[-w,y,r+c]];if(last)for(let i=0;i<8;i++){let n=(i+1)%8;panel(m,last[i],last[n],ring[n],ring[i])}last=ring}panel(m,...[0,1,4,5].map(i=>last[i]))}
skin(trim,[[.26,.74,-2.24,2.21,.16],[.36,.82,-2.34,2.3,.14],[.54,.83,-2.34,2.3,.12]]);
skin(paint,[[.46,.82,-2.32,2.27,.13],[.8,.846,-2.34,2.29,.12],[.97,.913,-2.33,2.22,.12],[1.035,.886,-2.29,1.42,.12],[1.06,.866,-2.26,1.2,.1]]);
skin(glass,[[1.052,.852,-2.25,1.22,.095],[1.525,.722,-1.925,.49,.096]]);skin(paint,[[1.52,.73,-1.94,.507,.095],[1.58,.706,-1.87,.43,.08],[1.614,.595,-1.8,.35,.04]]);
for(const s of [-1,1]){
for(const [z,z2,w,m] of [[-2.15,-1.833,.16,paint],[-1.24,-1.27,.1,trim],[-.37,-.4,.105,trim],[1.1,.392,.083,paint]])panel(m,[s*.86,1.05,z],[s*.86,1.05,z-w],[s*.733,1.53,z2-w],[s*.733,1.53,z2]);
box(chrome,s*.867,1.053,-.53,.019,.022,3.2);box(trim,s*.871,.833,-.25,.045,.061,2.03);box(trim,s*.865,.346,0,.08,.12,1.89);
for(const z of [-1.49,1.47]){
const r=s*.836;put(rubber,new T.CylinderGeometry(.373,.373,.238,32),r,.38,z,0,0,pi/2);put(trim,new T.CylinderGeometry(.255,.255,.25,28),r,.38,z,0,0,pi/2);
put(chrome,new T.TorusGeometry(.212,.016,5,28),s*.966,.38,z,0,pi/2);put(chrome,new T.CylinderGeometry(.084,.084,.27,12),r,.38,z,0,0,pi/2);
for(let j=0;j<8;j++){let a=pi*j/4;box(chrome,s*.964,.38+.139*Math.cos(a),z+.139*Math.sin(a),.015,.15,.036,a)}
put(trim,new T.TorusGeometry(.415,.043,6,22,pi),s*.91,.378,z,0,pi/2);for(let l of [-1,1])box(trim,s*.898,.425,z+l*.415,.086,.14,.08)
}
for(let z of [-.96,-.34,.92])box(trim,s*.87,.703,z,.026,.61,.013);for(let z of [-.81,-.17])box(chrome,s*.92,.925,z,.044,.032,.168);
box(trim,s*.945,1.11,.92,.196,.036,.066);box(paint,s*1.026,1.176,.912,.214,.126,.126,0,s*.22);box(glass,s*1.03,1.18,.85,.18,.09,.014,0,s*.22);
box(trim,s*.584,1.675,-.741,.047,.046,2.04);for(let z of [-1.67,.165])box(trim,s*.584,1.626,z,.06,.1,.12);
box(trim,s*.631,.887,-2.348,.437,.203,.043);box(lens,s*.631,.889,-2.375,.41,.176,.023);for(let y of [.844,.904,.949])box(rearMat,s*.648,y,-2.39,.337,.023,.018);box(bone,s*.49,.842,-2.391,.08,.043,.018);box(lens,s*.675,.478,-2.35,.223,.046,.018);
box(bone,s*.602,.847,2.284,.372,.134,.041);box(trim,s*.603,.864,2.309,.39,.016,.01);box(chrome,s*.62,.48,2.32,.2,.06,.03);
}
box(trim,0,.825,2.305,.806,.223,.032);for(let y of [.76,.817,.874])box(chrome,0,y,2.324,.8,.01,.014);
box(trim,0,.53,-2.36,1.57,.058,.048);box(trim,0,.779,-2.35,.592,.18,.026);box(bone,0,.779,-2.37,.48,.111,.016);for(let j=0;j<9;j++)box(trim,-.172+j*.043,.784,-2.381,.024,.038+.022*(j%2),.01);
box(chrome,0,.969,-2.343,.798,.021,.035);box(trim,0,1.547,-1.978,1.386,.048,.169);box(lens,0,1.52,-2.026,.45,.036,.035);box(trim,.156,1.13,-2.216,.59,.023,.028,0,0,.04);put(chrome,new T.CylinderGeometry(.052,.052,.21,12),.55,.236,-2.25,pi/2);put(trim,new T.CylinderGeometry(.045,.045,.018,12),.55,.236,-2.354,pi/2);
for(let [m,gs] of bins){let mesh=new T.Mesh(Rn(gs),m);mesh.castShadow=mesh.receiveShadow=true;Oa.add(mesh)}
}
