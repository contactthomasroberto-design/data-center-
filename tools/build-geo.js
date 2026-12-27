const fs=require('fs');const T=require('topojson-server'),C=require('topojson-client'),S=require('topojson-simplify');
let g3;const R=180/Math.PI,W=1000;
const pj=([a,b])=>{b=Math.max(-60,Math.min(83,b));return[W*(a+180)/360, 500-W/(2*Math.PI)*Math.log(Math.tan(Math.PI/4+b/2/R))]};
const unw=r=>{const l=r.map(a=>a[0]);return Math.max(...l)-Math.min(...l)>300?r.map(a=>a[0]<0?[a[0]+360,a[1]]:a):r};const fixG=g=>{if(g.type=='Polygon')g.coordinates=g.coordinates.map(unw);else if(g.type=='MultiPolygon')g.coordinates=g.coordinates.map(p=>p.map(unw));return g};
const mp=c=>typeof c[0]=='number'?pj(c):c.map(mp);
const ringA=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=(r[j][0]*r[i][1]-r[i][0]*r[j][1]);return s/2};
function cen(r){let A=ringA(r),x=0,y=0;for(let i=0,j=r.length-1;i<r.length;j=i++){const f=r[j][0]*r[i][1]-r[i][0]*r[j][1];x+=(r[j][0]+r[i][0])*f;y+=(r[j][1]+r[i][1])*f}return[x/6/A,y/6/A]}
const polys=g=>!g?[]:g.type=='Polygon'?[g.coordinates]:g.type=='MultiPolygon'?g.coordinates:[];
function path(g,dec,min){let s='';for(const p of polys(g))for(const r of p){if(Math.abs(ringA(r))<min||r.length<4)continue;
 let k=10**dec,q=r.map(a=>[Math.round(a[0]*k),Math.round(a[1]*k)]),o=[],l=null;for(const a of q){if(l&&a[0]==l[0]&&a[1]==l[1])continue;o.push(a);l=a}
 if(o.length<4)continue;s+='M'+o.slice(0,-1).map((a,i)=>i?(a[0]-o[i-1][0])+' '+(a[1]-o[i-1][1]):a[0]+' '+a[1]).join('l').replace(/ -/g,'-')+'z'}
 return s}
const big=g=>polys(g).map(p=>p[0]).sort((a,b)=>Math.abs(ringA(b))-Math.abs(ringA(a)))[0];
const wt=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
let wf=C.feature(wt,wt.objects.countries).features.filter(f=>f.id!='010'&&f.properties.name!='Antarctica');
wf.forEach(f=>fixG(f.geometry));wf.forEach(f=>f.geometry.coordinates=mp(f.geometry.coordinates));
let t=S.presimplify(T.topology({c:{type:'FeatureCollection',features:wf}}));t=S.simplify(t,.035);
const num={RW:646,KE:404,NG:566,CI:384,SN:686,GH:288,CD:180,ET:231,ZA:710,MA:504,EG:818,CH:756,FR:250,GB:826,MC:492,IT:380,ES:724,DE:276,NO:578,RU:643,AE:784,QA:634,SA:682,US:840,BR:76,IN:356,SG:702,JP:392,KZ:398,AU:36};
const inv=Object.fromEntries(Object.entries(num).map(([a,b])=>[b,a]));
let play={},bg='';
for(const f of C.feature(t,t.objects.c).features){const k=inv[+f.id];const o=wf.find(x=>x.id==f.id&&x.properties.name==f.properties.name);
 const d=path(f.geometry,2,.02);if(k){play[k]=d||path(o.geometry,3,0)}else bg+=d}
const GB={"Northern Ireland":"Irlande du Nord","West Wales and the Valleys":"Pays de Galles","East Wales":"Pays de Galles","North West":"Nord-Ouest","West Midlands":"Midlands","East Midlands":"Midlands","South West":"Sud-Ouest","Eastern":"Écosse","South Western":"Écosse","Highlands and Islands":"Écosse","North Eastern":"Écosse","North East":"Nord-Est","Yorkshire and the Humber":"Yorkshire","East":"Est","South East":"Sud-Est","Greater London":"Londres"};
const RU={Siberian:"Sibérie",Northwestern:"Nord-Ouest",Volga:"Volga",Central:"Moscou et Centre","Far Eastern":"Extrême-Orient",Urals:"Oural"};
const IT={"Valle d'Aosta":"Vallée d'Aoste",Piemonte:"Piémont",Lombardia:"Lombardie","Trentino-Alto Adige":"Trentin",Liguria:"Ligurie","Emilia-Romagna":"Émilie-Romagne",Marche:"Marches",Veneto:"Vénétie","Friuli-Venezia Giulia":"Frioul",Abruzzo:"Abruzzes",Apulia:"Pouilles",Basilicata:"Basilicate",Calabria:"Calabre",Toscana:"Toscane",Umbria:"Ombrie",Lazio:"Latium",Campania:"Campanie",Sicily:"Sicile",Sicilia:"Sicile",Sardegna:"Sardaigne"};
const ES={"Foral de Navarra":"Navarre","País Vasco":"Pays basque","Aragón":"Aragon","Cataluña":"Catalogne",Extremadura:"Estrémadure","Andalucía":"Andalousie",Galicia:"Galice","Castilla y León":"Castille-et-León",Valenciana:"Valence",Murcia:"Murcie",Asturias:"Asturies",Cantabria:"Cantabrie","Castilla-La Mancha":"Castille-La Manche",Madrid:"Madrid","La Rioja":"La Rioja","Islas Baleares":"Baléares","Canary Is.":"Canaries"};
const JP={Kyushu:"Kyushu",Shikoku:"Shikoku",Chugoku:"Chugoku",Kinki:"Kansai (Osaka)",Chubu:"Chubu",Tohoku:"Tohoku",Kanto:"Kanto (Tokyo)",Hokkaido:"Hokkaido",Okinawa:"Okinawa"};
const box={US:[-125,24,-66,50],FR:[-5.2,41.3,9.6,51.2],ES:[-9.5,35.8,4.5,43.9],NO:[4,57.8,31.5,71.3],RU:[27,42,180,76],AU:[112,-44,154,-10],JP:[128,30.5,146,45.7],CD:null,ZA:[16.4,-35,33,-22],GB:[-8.3,49.8,2,59.2],IN:[68,7,97.5,36],BR:null,AE:null};
const a1=JSON.parse(fs.readFileSync('a1.geojson')).features;const regs={},bx={};
for(const c in num){let f=a1.filter(x=>x.properties.iso_a2==c&&x.geometry);
 const nm=x=>{const p=x.properties;let n=p.name_fr||p.name;
  if(c=='FR'){n=p.region;if(/Guy|Mart|Guad|Réun|Mayo/.test(n))return null;return n}
  if(c=='GB')return GB[p.region]||(console.log('GB?',p.region),null);if(c=='RU')return RU[p.region]||null;if(c=='IT')return IT[p.region]||p.region;
  if(c=='ES')return /Ceuta|Melilla/.test(p.region)?null:ES[p.region]||p.region;
  if(c=="JP"&&/Saga|Nagasaki/.test(p.name))return "Kyushu";if(c=='JP')return JP[p.region]||(/Mie|Hyogo|Hyōgo/.test(p.name)?JP.Kinki:(console.log('JP?',p.name),null));
  if(c=='MA'&&/Dahab|Laâyoune/.test(n))return null; if(/neutre|Jervis|Macquarie|Lord Howe/i.test(n))return null;
  if(c=='SG')return ({'du Sud-Ouest':'Sud-Ouest','Singapour central':'Centre','du Sud-Est':'Sud-Est','du Nord-Est':'Nord-Est'})[n]||'Nord-Ouest';
  n=n.replace(/^(canton d[eu]s? |canton d'|république d[eu] |région de |région des |Oblys d[ue] |Région d[ue] |District de |État de |gouvernorat d[eu]s? |province d[eu] |Gouvernorat d[eu]s? )/i,'').replace(/^l['’]/,'');return n[0].toUpperCase()+n.slice(1)};
 f=f.filter(x=>nm(x));f.forEach(x=>{x.n=nm(x);if(c=='RU')x.geometry.coordinates=(function w(q){return typeof q[0]=='number'?(q[0]<0?[q[0]+360,q[1]]:q):q.map(w)})(x.geometry.coordinates);x.geometry.coordinates=mp(x.geometry.coordinates)});
 const mx=[1e9,1e9,-1e9,-1e9];const ext=r=>r.forEach(([x,y])=>{mx[0]=Math.min(mx[0],x);mx[1]=Math.min(mx[1],y);mx[2]=Math.max(mx[2],x);mx[3]=Math.max(mx[3],y)});
 if(box[c]){const b=box[c];ext([pj([b[0],b[1]]),pj([b[2],b[3]])])}else f.forEach(x=>polys(x.geometry).forEach(p=>ext(p[0])));
 const w=Math.max(mx[2]-mx[0],mx[3]-mx[1]),dec=Math.max(1,Math.ceil(Math.log10(900/w)));bx[c]=[mx[0],mx[1],mx[2]-mx[0],mx[3]-mx[1]].map(v=>+v.toFixed(3));
 let tp=T.topology({c:{type:'FeatureCollection',features:f.map(x=>({type:'Feature',properties:{n:x.n},geometry:x.geometry}))}});
 tp=S.simplify(S.presimplify(tp),(w/330)**2);
 const by={};tp.objects.c.geometries.forEach(x=>(by[x.properties.n]??=[]).push(x));
 regs[c]=Object.entries(by).map(([n,gs])=>{const m=C.merge(tp,gs),b=big(m);if(!b)return console.log('lost',c,n),0;return[n,dec,path(m,dec,(w/250)**2/3)||path(m,dec,0),cen(b).map(v=>+v.toFixed(3))]}).filter(x=>x&&x[2]);
 console.log(c,regs[c].length,JSON.stringify(regs[c]).length,regs[c].map(r=>r[0]).join('|'))}
fs.mkdirSync(require('path').join(__dirname,'../js'),{recursive:true});
fs.writeFileSync(require('path').join(__dirname,'../js/geo.js'),'// Fond de carte Natural Earth (domaine public), projeté en Mercator (largeur 1000).\nconst GEO_BG='+JSON.stringify(bg)+';\nconst GEO_PLAY={\n'+Object.entries(play).map(([k,v])=>k+':'+JSON.stringify(v)).join(',\n')+'};\nconst GEO_BOX='+JSON.stringify(bx)+';\n// [nom, décimales, tracé, centre]\nconst GEO_REG={\n'+Object.entries(regs).map(([k,v])=>k+':'+JSON.stringify(v)).join(',\n')+'};\n');
console.log(bg.length,Object.keys(play).length)
