// Moteur du jeu : aucun accès au DOM. 1 seconde = 1 jour.
const VERSION=1;
let S=null;
const bus={news(){},toast(){},ring(){},changed(){}};
const rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.floor(Math.random()*a.length)], clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const uid=()=>Math.random().toString(36).slice(2,9);
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%1009;return h/1009};
const item=id=>ITEMS.find(i=>i.id==id)||HOUSES.find(i=>i.id==id);
const contact=id=>id=='maman'?MAMAN:CONTACTS.find(c=>c.id==id);
const woman=id=>WOMEN.find(w=>w.id==id);

function newState(name,hold){return{v:VERSION,name,hold,cash:12e4,t:0,loc:'RW',rep:50,infl:10,risk:0,stake:1,debt:0,credit:0,
  reg:{'RW|Kigali':{}},open:['RW'],co:[],mkt:[],mktT:0,idx:1,ctr:[],tend:[],tendT:40,rel:{},cd:{},th:{},q:[],evT:35,seen:[],news:[],
  own:{},wear:{},wom:{},wed:null,clubs:[],upg:{},mi:0,boost:null,frozen:0,fl:{},st:{taps:0,bought:0,won:0,titles:0,borrow:0,earned:0},saved:Date.now()}}

const lvl=k=>Object.values(S.reg).reduce((a,r)=>a+(r[k]||0),0);
const maxLvl=k=>Math.max(0,...Object.values(S.reg).map(r=>r[k]||0));
const wife=()=>S.wed?woman(S.wed):null;
function mod(k){let m=1;for(const u of UPGRADES)if(S.upg[u.id]&&u[k])m*=u[k];const w=wife();if(w){const b=BONUS[w.bonus][1][k];if(b)m*=b}return m}
const regF=key=>{const[c,r]=key.split('|');return COUNTRIES[c].f*(r==COUNTRIES[c].key?1:.65+.3*hash(key))};
const stepMul=n=>2**STEPS.filter(s=>n>=s).length;
const nextStep=n=>STEPS.find(s=>s>n);
function siteInfo(key){const r=S.reg[key]||{},c=COUNTRIES[key.split('|')[0]];let need=0,sup=0;for(const k in BUILD){const m=BUILD[k].mw*(r[k]||0);m>0?need+=m:sup-=m}
  const auto=need?Math.min(1,sup/need):1;return{need,sup,auto,heat:(r.dc||0)>=5}}
function unitInc(key,k){const b=BUILD[k],i=siteInfo(key),c=COUNTRIES[key.split('|')[0]];let v=b.inc*regF(key)*stepMul(S.reg[key]?.[k]||0);
  if(b.fam=='Numérique'){if(k!='solar')v*=(1-c.pow*(1-i.auto))*mod('dig')}else v*=mod('imm');
  if(k=='hotel'&&i.heat)v*=1.5;return v}
const regInc=key=>{let s=0;const r=S.reg[key];for(const k in r)if(r[k])s+=unitInc(key,k)*r[k];return s};
const cost=(key,k,n=1)=>{const l=S.reg[key]?.[k]||0;return BUILD[k].base*regF(key)*GROWTH**l*(GROWTH**n-1)/(GROWTH-1)};
const room=(key,k)=>BUILD[k].max-(S.reg[key]?.[k]||0);
function maxBuy(key,k){let n=0,c=S.cash,m=room(key,k);while(n<m&&cost(key,k,n+1)<=c)n++;return n}
const landCost=c=>5e5*COUNTRIES[c].f*1.7**(Object.keys(S.reg).filter(k=>k.startsWith(c+'|')).length-1);
const openCost=c=>8e5*COUNTRIES[c].f**1.33;
const clubInc=c=>c.price/1100*(1+.3*c.stad)*({3:1,2:1.6,1:3})[c.d];
function prestige(){let p=0;for(const id in S.own){const i=item(id);if(i)p+=i.p}for(const c of S.clubs)p+=10*(4-c.d)+c.str/4;const w=wife();if(w&&BONUS[w.bonus][1].pres)p+=60;return Math.round(p)}
// Calculs coûteux gardés en mémoire jusqu'au prochain changement (voir dirty)
let memo={};const dirty=()=>{memo={}};
const parts=()=>memo.p??=calcParts();
const assets=()=>memo.a??=calcAssets();
function calcParts(){const g={'Numérique':0,'Immobilier':0,'Sociétés':0,'Contrats publics':0,'Foot':0};
  for(const key in S.reg)for(const k in S.reg[key])if(S.reg[key][k])g[BUILD[k].fam]+=unitInc(key,k)*S.reg[key][k];
  for(const c of S.co)if(!c.start)g['Sociétés']+=c.inc*mod('co');for(const c of S.ctr)g['Contrats publics']+=c.inc;for(const c of S.clubs)g.Foot+=clubInc(c);return g}
const globalMul=()=>mod('all')*(.8+S.rep/250)*(1+prestige()/2500)*(S.boost&&S.boost.until>S.t?S.boost.m:1)*(S.frozen>S.t?.4:1);
const gross=()=>Object.values(parts()).reduce((a,b)=>a+b,0)*globalMul();
const core=()=>{const p=parts();return p['Numérique']+p['Immobilier']};
const coMax=()=>S.upg.ma?8:5;
const interest=()=>S.debt*.0012;
const income=()=>gross()*S.stake-interest();
const amt=d=>d*Math.max(250,gross());
const creditMax=()=>7e5+S.credit+gross()*100;
function calcAssets(){let v=0;for(const key in S.reg){v+=regInc(key)*150;}for(const c of S.co)v+=c.start?c.price:coVal(c);for(const c of S.clubs)v+=c.price*(.6+c.str/100);for(const id in S.own){const i=item(id);if(i)v+=i.c*.8}return v}
const worth=()=>S.cash+assets()*1-S.debt;
const coVal=c=>c.inc*c.mult*S.idx;
const flying=()=>ITEMS.some(i=>i.k=='jet'&&S.own[i.id]);
const travelCost=()=>flying()?0:Math.max(1500,amt(2));
const can=c=>S.cash>=c;
function pay(c){if(S.cash<c){bus.toast('Pas assez de cash');return false}S.cash-=c;return true}
function news(t){S.news.unshift({t,d:S.t});S.news.length=Math.min(S.news.length,40);bus.news(t)}

// ---- Construire
function build(key,k,n=1){if(n<1||!S.reg[key]||n>room(key,k)||!pay(cost(key,k,n)))return false;const o=S.reg[key][k]||0;S.reg[key][k]=o+n;
  const st=STEPS.filter(s=>s>o&&s<=o+n);if(st.length)bus.toast(`${BUILD[k].n} : palier ${st.at(-1)}, revenus ×${2**st.length}`);
  if(k=='dc'&&o<20&&o+n>=20)news(`${S.hold} inaugure un campus de 20 MW : ${key.split('|')[1]}, ${COUNTRIES[key.split('|')[0]].n}.`);
  bus.changed();return true}
function openCountry(c){if(S.open.includes(c)||!pay(openCost(c)))return false;S.open.push(c);S.reg[c+'|'+COUNTRIES[c].key]={};S.loc=c;news(`${S.hold} ouvre un bureau : ${COUNTRIES[c].n}.`);bus.changed();return true}
function buyLand(c,r){const key=c+'|'+r;if(S.reg[key]||!S.open.includes(c)||!pay(landCost(c)))return false;S.reg[key]={};bus.changed();return true}
function travel(c){if(c==S.loc)return true;if(!pay(travelCost()))return false;S.loc=c;bus.changed();return true}
function prospect(){const v=Math.max(250,gross()*.25*S.stake);S.cash+=v;S.st.taps++;S.st.earned+=v;return v}
function buyUpg(id){const u=UPGRADES.find(x=>x.id==id);if(S.upg[id]||!pay(u.c))return;S.upg[id]=1;bus.toast(u.n+' : recrutée');bus.changed()}

// ---- Finance
function borrow(v){v=Math.min(v,creditMax()-S.debt);if(v<=0)return bus.toast('Plafond de crédit atteint');S.debt+=v;S.cash+=v;S.st.borrow=1;bus.changed()}
function repay(v){v=Math.min(v,S.debt,S.cash);if(v<=0)return;S.debt-=v;S.cash-=v;if(S.debt<1)S.debt=0;bus.changed()}
const buybackCost=()=>Math.max(1e6,(worth()-S.cash+S.debt)*.05*1.2);
function buyback(){if(S.stake>=1||!pay(buybackCost()))return;S.stake=Math.min(1,+(S.stake+.05).toFixed(4));bus.changed()}

// ---- Effets génériques
function fx(e,cid){if(!e)return'';const out=[];
  if(e.p!=null){const ok=Math.random()<e.p;const{p,ok:a,ko:b,...rest}=e;const r=fx(rest,cid);const r2=fx(ok?a:b,cid);return[r,ok?'Réussi':'Raté',r2].filter(Boolean).join(' · ')}
  if(e.cash){let v=amt(Math.abs(e.cash))*Math.sign(e.cash);if(v<0)v=-Math.min(-v,Math.max(0,S.cash));S.cash+=v;out.push((v<0?'−':'+')+money(Math.abs(v)))}
  if(e.rep){const v=e.rep>0?e.rep*mod('pr'):e.rep;S.rep=clamp(S.rep+v);out.push('Réputation '+sg(v))}
  if(e.infl){S.infl=clamp(S.infl+e.infl);out.push('Influence '+sg(e.infl))}
  if(e.risk){S.risk=clamp(S.risk+e.risk);out.push('Risque '+sg(e.risk))}
  if(e.rel&&cid){S.rel[cid]=clamp((S.rel[cid]??20)+e.rel);out.push('Relation '+sg(e.rel))}
  if(e.all){S.boost={m:e.all,until:S.t+180};out.push(`Revenus ×${String(e.all).replace('.',',')} pendant 180 jours`)}
  if(e.credit){S.credit+=amt(80);out.push('Plafond de crédit relevé')}
  if(e.stake){const v=Math.max(2e6,assets()*e.stake*1.1);S.stake=Math.max(.2,+(S.stake-e.stake).toFixed(4));S.cash+=v;S.fl.fund=1;out.push('+'+money(v),`Ta part : ${Math.round(S.stake*100)} %`)}
  if(e.foot&&S.clubs[0]){S.clubs[0].str=clamp(S.clubs[0].str+e.foot,1,99);out.push(S.clubs[0].n+' : niveau +'+e.foot)}
  return out.join(' · ')}
const sg=v=>(v>0?'+':'−')+Math.abs(Math.round(v*10)/10).toString().replace('.',',');
function money(v){const n=v<0;v=Math.abs(v);let r;if(v<1e4)r=Math.round(v).toLocaleString('fr-FR');else{const u=[[1e15,'mille\u00a0Bn'],[1e12,'Bn'],[1e9,'Md'],[1e6,'M'],[1e3,'k']].find(x=>v>=x[0]*.9995);const q=v/u[0];r=(q>=100?Math.round(q):q>=10?q.toFixed(1):q.toFixed(2)).toString().replace('.',',')+'\u00a0'+u[1]}return(n?'−':'')+r+'\u00a0$'}

// ---- Contacts et événements
const known=c=>S.mi>=c.at||(c.at<90&&c.c!='RW'&&S.open.includes(c.c)&&S.mi>=c.at-4);
const contacts=()=>[...CONTACTS.filter(known),MAMAN];
const rel=id=>S.rel[id]??(id=='maman'?100:id=='awa'?80:20);
function say(id,me,t){(S.th[id]??=[]).push({me:me?1:0,t,d:S.t});if(S.th[id].length>20)S.th[id].shift()}
function actionsFor(c,ch){return Object.entries(ACTIONS).filter(([k,a])=>(!a.r||a.r==c.r)&&a.ch.includes(ch)&&!(k=='gift'&&c.r=='fam')).map(([k,a])=>{const left=(S.cd[c.id+k]||0)-S.t;let no='';if(left>0)no=`Dans ${Math.ceil(left)} jours`;else if(a.rel&&rel(c.id)<a.rel)no=`Relation ${a.rel} requise`;else if(a.need=='club'&&!S.clubs.length)no='Il te faut un club';else if(a.cash&&!can(amt(-a.cash)))no='Pas assez de cash';else if(a.fx.infl<0&&S.infl< -a.fx.infl)no='Pas assez d\'influence';return{k,...a,no,price:a.cash?amt(-a.cash):0}})}
function doAction(cid,k){const a=ACTIONS[k],c=contact(cid);S.cd[cid+k]=S.t+a.cd;let r=[];if(a.cash)r.push(fx({cash:a.cash}));const e={...a.fx};if(a.shady&&(c.r=='gov'||c.r=='press'))e.risk=5;
  if(e.risk&&COUNTRIES[c.c])e.risk=Math.round(e.risk*(1.25-COUNTRIES[c.c].cor*.6));r.push(fx(e,cid));say(cid,1,a.say[0]);say(cid,0,a.say[1]);bus.changed();return{q:a.say[0],a:a.say[1],r:r.filter(Boolean).join(' · ')}}
function spawnEvent(){const pool=EVENTS.filter(e=>(!e.c||e.c(S))&&!S.seen.includes(e.id)&&!S.q.some(q=>q.ev==e.id)).map(e=>{if(contact(e.from))return[e,e.from];const cs=CONTACTS.filter(c=>c.r==e.from&&known(c));return cs.length?[e,pick(cs).id]:null}).filter(Boolean);
  if(!pool.length){S.seen=S.seen.slice(-4);return}const[e,cid]=pick(pool);S.seen.push(e.id);if(S.seen.length>14)S.seen.shift();push(e,cid)}
function push(e,cid){const q={id:uid(),ev:e.id,cid,via:e.via,d:S.t,un:1};S.q.push(q);if(e.via=='sms')say(cid,0,e.t);bus.ring(q,e)}
const evDef=id=>EVENTS.find(e=>e.id==id)||SPECIAL[id];
function answer(qid,i){const q=S.q.find(x=>x.id==qid);if(!q)return null;const o=evDef(q.ev).o[i];if(o[1].cash<0&&!can(amt(-o[1].cash))&&S.cash<amt(-o[1].cash)*.5){bus.toast('Pas assez de cash pour ça');return null}
  S.q=S.q.filter(x=>x!=q);if(o[3])o[3](S);const r=fx(o[1],q.cid);if(q.via=='sms'){say(q.cid,1,o[0]);say(q.cid,0,o[2])}bus.changed();return{a:o[2],r}}
const SPECIAL={
  fund:{id:'fund',via:'mail',from:'marcus',t:'J\'ai lu ton dossier : 4,5 hectares à Kigali, 5 MW pour commencer, 20 MW à terme, et un hôtel chauffé par les serveurs. J\'aime. Stonebridge met 4 M$ pour 30 % de ta holding. Réponds vite, mon comité est jeudi.',
    o:[['Accepter : 4 M$ contre 30 %',{},'Bienvenue chez Stonebridge. Le virement est parti.',s=>{s.cash+=4e6;s.stake=.7;s.fl.fund=1}],['Contre-proposer 20 %',{},'Tu négocies. Bien. Regarde ton compte, tu as ma réponse.',s=>{s.fl.fund=1;if(Math.random()<.6){s.cash+=4e6;s.stake=.8;bus.toast('Accepté : 4 M$ contre 20 %')}else{s.cash+=26e5;s.stake=.8;bus.toast('Réponse : 2,6 M$ contre 20 %')}}],['Refuser et rester seul maître',{rep:2},'Courageux. Ou têtu. On se reverra. La banque Vauclair peut t\'aider en attendant.',s=>{s.fl.fund=1;s.credit+=8e5}]]},
  raid:{id:'raid',via:'call',from:'solene',t:'Ils sont dans tes bureaux. Perquisition, comptes gelés pour 120 jours. On fait quoi ?',
    o:[['Coopérer et payer l\'amende',{rep:-8},'C\'est douloureux, mais c\'est fini. On repart propre.',s=>{s.cash*=.75;s.risk=20}],['Plaider jusqu\'au bout',{p:.5,ok:{rep:8},ko:{rep:-18}},'Le tribunal a tranché.',s=>{s.cash*=.88;s.risk=35}],['Faire intervenir tes amis',{infl:-45,rep:-4},'Le procureur a été muté. Aux archives.',s=>{s.risk=45}]]},
};

// ---- Fusions et acquisitions
function genTarget(){const c=pick(S.open),start=Math.random()<.35,sc=pick(SECTORS);
  if(start){const price=Math.max(2e4,amt(rnd(8,35)));return{id:uid(),start:1,n:pick(CO1)+(pick(['ly','io',' AI','Pay','Lab'])),sec:'Startup',ic:'rocket',c,price,pitch:pick(ST),until:0}}
  const inc=Math.max(150,core()*rnd(.05,.2)),mult=rnd(130,300);return{id:uid(),n:pick(CO1)+' '+pick(CO2),sec:sc[0],ic:sc[1],c,inc,mult,price:inc*mult,flaw:Math.random()<.3/(S.upg.ma?2:1)?pick(FLAW):null,dd:0,neg:0}}
function refreshMkt(){S.mkt=Array.from({length:3+(S.upg.ma?1:0)},genTarget);S.mktT=150;S.idx=clamp(S.idx*rnd(.88,1.14),.6,1.7)}
function dd(id){const m=S.mkt.find(x=>x.id==id);if(!m||m.dd||!pay(m.price*.02))return;m.dd=1;bus.changed()}
function negotiate(id,off){const m=S.mkt.find(x=>x.id==id);if(!m||m.neg)return;m.neg=1;if(Math.random()<(off<.2?.68:.36)+(m.dd&&m.flaw?.2:0)){m.price*=1-off;bus.toast(`Accepté : ${Math.round(off*100)} % de moins`)}else if(Math.random()<.45){S.mkt=S.mkt.filter(x=>x!=m);bus.toast('Offre jugée insultante, le vendeur se retire')}else bus.toast('Refusé. Le prix ne bouge pas');bus.changed()}
function buyCo(id,lbo){const m=S.mkt.find(x=>x.id==id);if(!m)return;if(S.co.length>=coMax())return bus.toast(`Portefeuille plein (${coMax()}). Revends d'abord une société`);const cashNeed=lbo?m.price*.35:m.price;if(lbo&&S.debt+m.price*.65>creditMax()*2)return bus.toast('Trop de dette pour un LBO');if(!pay(cashNeed))return;if(lbo)S.debt+=m.price*.65;
  S.mkt=S.mkt.filter(x=>x!=m);if(m.start)m.until=S.t+rnd(100,260);else{m.lv=0;if(m.flaw){m.inc*=.6;bus.toast('Vice caché : '+m.flaw)}}S.co.push(m);S.st.bought++;if(!m.start)news(`${S.hold} rachète ${m.n}.`);bus.changed()}
const optCost=c=>c.price*.12*(1+c.lv*.6);
function optimise(id,soft){const c=S.co.find(x=>x.id==id);if(!c||c.lv>=4)return;if(soft){if(!pay(optCost(c)))return;c.inc*=1.25}else{c.inc*=1.3;fx({rep:-5})}c.lv++;bus.changed()}
function sellCo(id){const c=S.co.find(x=>x.id==id);if(!c||c.start)return;const v=coVal(c);S.cash+=v;S.co=S.co.filter(x=>x!=c);bus.toast(`${c.n} vendue ${money(v)}`);news(`${S.hold} cède ${c.n} pour ${money(v)}.`);bus.changed()}

// ---- Appels d'offres
function genTender(){const c=pick(S.open),t=pick(TENDERS);S.tend.push({id:uid(),c,n:t[0],ic:t[1],share:rnd(.12,.38),until:S.t+rnd(120,240)});}
const tenderInc=t=>Math.max(400,core()*t.share);
const relGov=c=>{const g=CONTACTS.find(x=>x.r=='gov'&&x.c==c);return g?rel(g.id):20};
function bidOpts(t){const c=COUNTRIES[t.c],b=.18+S.rep/260+relGov(t.c)/500;return[
  {k:0,n:'Dossier propre',d:'Le meilleur projet gagne. Peut-être.',p:Math.min(.95,b),cash:amt(4)},
  {k:1,n:'Lobbying',d:'15 d\'influence, dîners et amitiés.',p:Math.min(.95,b+.22),cash:amt(10),infl:15,risk:2},
  {k:2,n:'Enveloppe',d:'Rapide, efficace, illégal.',p:Math.min(.95,b+.15+.35*c.cor),cash:amt(28),risk:Math.round(20*(1.25-c.cor*.7))}]}
function bid(id,k){const t=S.tend.find(x=>x.id==id);if(!t)return;const o=bidOpts(t)[k];if(o.infl&&S.infl<o.infl)return bus.toast('Pas assez d\'influence');if(!pay(o.cash))return;if(o.infl)S.infl-=o.infl;if(o.risk)S.risk=clamp(S.risk+o.risk);
  const inc=tenderInc(t);S.tend=S.tend.filter(x=>x!=t);const ok=Math.random()<o.p;if(ok){S.ctr.push({id:t.id,n:t.n,c:t.c,ic:t.ic,inc,until:S.t+600});S.st.won++;S.rep=clamp(S.rep+2);news(`${S.hold} remporte le marché « ${t.n} » : ${COUNTRIES[t.c].n}.`)}bus.changed();return{ok,t,inc}}
function donate(){const n=pick(NGO);const r=fx({cash:-30,rep:7,risk:-3});bus.toast(n+' : '+r);bus.changed()}

// ---- Foot
const DSTR={3:42,2:61,1:80};
function newSeason(c){c.pl=0;c.pts=0;c.log=[];const u=[...RIVALS].sort(()=>Math.random()-.5).slice(0,7);c.tb=u.map(n=>({n:n+' '+pick(RIVC),s:Math.round(DSTR[c.d]+rnd(-9,9)),p:0}));c.tm=genPlayers(c)}
function genPlayers(c){return Array.from({length:3},()=>{const g=1+Math.floor(rnd(0,4));return{id:uid(),n:pick(PFIRST)+' '+pick(PLAST),pos:pick(POS),age:Math.round(rnd(18,33)),g,price:c.price*.07*g**1.15*1.05**Math.max(0,c.str-c.lv)*rnd(.8,1.3)}})}
function buyClub(id){const k=CLUBS.find(x=>x.id==id);if(S.clubs.some(c=>c.id==id)||!pay(k.price))return;const c={id,n:k.n,c:k.c,col:k.col,price:k.price,lv:k.lv,d:k.d,str:k.lv,stad:0,acad:0,mt:12};newSeason(c);S.clubs.push(c);news(`${S.name||'Un magnat'} rachète ${k.n}.`);bus.changed()}
function sign(cid,pid){const c=S.clubs.find(x=>x.id==cid),p=c.tm.find(x=>x.id==pid);if(!p||!pay(p.price))return;c.str=clamp(c.str+p.g,1,99);c.tm=c.tm.filter(x=>x!=p);bus.toast(`${p.n} signe : niveau +${p.g}`);bus.changed()}
const stadCost=c=>c.price*.35*1.7**c.stad, acadCost=c=>c.price*.25*1.8**c.acad;
function clubUp(cid,k){const c=S.clubs.find(x=>x.id==cid);if(!pay(k=='stad'?stadCost(c):acadCost(c)))return;c[k]++;bus.changed()}
function playMatch(c){const foot=wife()&&BONUS[wife().bonus][1].foot||0,me=c.str+foot,o=c.tb[c.pl%7],home=c.pl%2==0,p=1/(1+Math.exp(-(me-o.s+(home?2:-1))/7));const x=Math.random();const w=x<p*.82?3:x<p*.82+.2?1:0;
  let a=Math.floor(rnd(0,3)),b=Math.floor(rnd(0,3));if(w==3&&a<=b)a=b+1;if(w==0&&b<=a)b=a+1;if(w==1)b=a;c.pts+=w;if(!w)o.p+=3;if(w==1)o.p++;for(const t of c.tb)if(t!=o){const q=Math.random();t.p+=q<.3+(t.s-DSTR[c.d])/40?3:q<.6?1:0}
  c.pl++;c.log.unshift({o:o.n,a,b,w});c.log.length=Math.min(5,c.log.length);if(c.pl>=14){const rk=rank(c);let m;if(rk==1){S.cash+=c.price*.6;if(c.d>1){c.d--;m=`${c.n} est champion et monte : ${DIVN[c.d].toLowerCase()} !`}else{S.st.titles++;S.rep=clamp(S.rep+10);m=`${c.n} est champion de première division !`}}else m=`${c.n} termine ${rk}e.`;news(m);bus.toast(m);c.str=clamp(c.str-1.5+c.acad*.8,1,99);newSeason(c)}}
const table=c=>[...c.tb.map(t=>({n:t.n,p:t.p})),{n:c.n,p:c.pts,me:1}].sort((a,b)=>b.p-a.p||(b.me||0)-(a.me||0));
const rank=c=>table(c).findIndex(t=>t.me)+1;

// ---- Vie privée
function buyItem(id){const i=item(id);if(i.k!='ring'&&S.own[id])return;if(i.k=='house'&&S.loc!=i.c0)return bus.toast('Il faut être sur place');if(!pay(i.c))return;S.own[id]=(S.own[id]||0)+1;if(i.k!='ring')S.wear[i.k]=id;bus.toast('À toi : '+i.n);bus.changed()}
function sellItem(id){const i=item(id);if(!S.own[id])return;S.cash+=i.c*.8;S.own[id]--;if(!S.own[id])delete S.own[id];if(S.wear[i.k]==id)delete S.wear[i.k];bus.changed()}
const charm=()=>Math.min(60,['watch','cloth','car','boat'].reduce((a,k)=>a+Math.sqrt(S.wear[k]?item(S.wear[k]).p:0)*2.2,0));
const venueCost=l=>Math.max(300*l*l,amt(l*1.2));
function goOut(l){if(!pay(venueCost(l)))return null;const free=WOMEN.filter(w=>w.c==S.loc&&!S.wom[w.id]);const x=Math.random();
  if(free.length&&x<.45+charm()/200+l*.06)return{k:'w',w:pick(free)};
  if(x<.82)return{k:'biz',r:fx(pick([{infl:9},{infl:6,rep:2},{cash:12},{infl:12,risk:4}])),t:pick(['Tu finis la soirée à la table d\'un ancien ministre. Il parle beaucoup.','Un armateur te raconte sa vie et te laisse sa carte.','Tu paies une tournée. La salle entière connaît ton nom.','Un banquier un peu ivre te confie un nom intéressant.'])};
  if(x<.92)return{k:'pap',r:fx({rep:-4}),t:'Un paparazzi t\'attendait à la sortie. La photo est très mauvaise.'};
  return{k:'nul',r:fx({rep:1}),t:'Musique trop forte, glaçons trop gros. Tu rentres tôt.'}}
function meet(id,tone){const w=woman(id),ok=w.tone==tone;const love=clamp(18+(ok?14:0)+charm()/4-(w.int&&S.risk>50?15:0));S.wom[id]={love,st:'date',cd:0};bus.changed();return{ok,love}}
const dateCost=k=>Math.max(k=='luxe'?6e3:900,amt(k=='luxe'?8:2.5));
function date(id,k,tone){const w=woman(id),r=S.wom[id];if(!pay(dateCost(k)))return null;let g=5+(w.like==k?10:0)+(w.tone==tone?10:-1)+charm()/12;const bad=w.int&&S.risk>50;if(bad)g-=14;r.love=clamp(r.love+g);r.cd=S.t+50;let sc='';
  if(S.wed&&S.wed!=id&&Math.random()<.35){const m=S.wom[S.wed];m.love=clamp(m.love-30);sc='Une photo de vous deux circule. '+woman(S.wed).n.split(' ')[0]+' l\'a vue. '+fx({rep:-9});news('Photo volée : '+S.name+' en charmante compagnie.')}
  bus.changed();return{g:Math.round(g),like:w.like==k,tone:w.tone==tone,bad,sc}}
function giftW(id){const r=S.wom[id];const c=Math.max(2e3,amt(6));if(r.gcd>S.t||!pay(c))return;r.gcd=S.t+90;r.love=clamp(r.love+(woman(id).like=='luxe'?12:6));bus.changed()}
function propose(id,ring){const r=S.wom[id];if(S.wed||!S.own[ring])return;const rg=item(ring);if(Math.random()<(r.love-45)/55+(rg.c>5e4?.12:0)){r.st='fiancee';S.own[ring]--;if(!S.own[ring])delete S.own[ring];bus.changed();return true}r.love=clamp(r.love-12);bus.changed();return false}
function marry(id,big,pre){const r=S.wom[id];const c=big?Math.max(4e5,amt(60)):Math.max(5e3,amt(3));if(!pay(c))return false;r.st='wife';r.love=clamp(r.love+(big?12:6)-(pre?10:0));r.pre=pre?1:0;S.wed=id;fx({rep:big?8:3,infl:big?15:0});news(`${S.name} épouse ${woman(id).n}.`);bus.changed();return true}
function divorce(){const id=S.wed;if(!id)return;const r=S.wom[id],cut=r.pre?.05:.25;const v=Math.max(0,S.cash)*cut;S.cash-=v;r.st='ex';r.love=0;S.wed=null;S.rep=clamp(S.rep-5);news(`Divorce : ${woman(id).n} quitte ${S.name} avec ${money(v)}.`);bus.toast(`Divorce prononcé : −${money(v)}`);bus.changed()}

// ---- Horloge
function tick(dt){dirty();S.t+=dt;const inc=income();S.cash+=inc*dt;if(inc>0)S.st.earned+=inc*dt;
  if(S.cash<0){S.debt-=S.cash;S.cash=0}
  S.risk=clamp(S.risk-.035*mod('law')*dt);S.infl=clamp(S.infl+.012*dt);if(S.rep>50)S.rep-=.004*dt;else S.rep+=.01*dt;
  const w=wife();if(w){const b=BONUS[w.bonus][1];if(b.rep)S.rep=clamp(S.rep+b.rep*dt);if(b.infl)S.infl=clamp(S.infl+b.infl*dt);const m=S.wom[S.wed];if(m.love<1){divorce()}}
  for(const id in S.wom){const r=S.wom[id];if(r.st!='ex')r.love=clamp(r.love-(r.st=='wife'?.018:.012)*dt)}
  S.ctr=S.ctr.filter(c=>c.until>S.t);
  if(S.mi>=7){if((S.mktT-=dt)<=0)refreshMkt();S.tend=S.tend.filter(t=>t.until>S.t);if((S.tendT-=dt)<=0&&S.tend.length<3){genTender();S.tendT=rnd(45,90)}}
  for(const c of[...S.co])if(c.start&&c.until<=S.t){S.co=S.co.filter(x=>x!=c);const x=Math.random(),m=x<.5?0:x<.82?rnd(1.4,2.6):x<.96?rnd(4,7):rnd(12,25);S.cash+=c.price*m;const t=m?`${c.n} est rachetée : ×${m.toFixed(1).replace('.',',')} pour toi`:`${c.n} a fait faillite`;bus.toast(t);news(t+'.')}
  for(const c of S.clubs)if((c.mt-=dt)<=0){playMatch(c);c.mt+=12;if(c.mt<0)c.mt=12}
  if(S.mi>=3&&!S.fl.fund&&!S.fl.mail){S.fl.mail=1;push(SPECIAL.fund,'marcus')}
  if(S.risk>=99&&S.frozen<S.t){S.frozen=S.t+120;S.risk=70;push(SPECIAL.raid,'solene');news(`Perquisition au siège de ${S.hold}.`)}
  if(S.mi>=4&&(S.evT-=dt)<=0){if(S.q.length<4)spawnEvent();S.evT=rnd(50,85)}
}
const mission=()=>MISSIONS[S.mi];
function claim(){const m=mission();if(!m||!m.ok(S))return;S.cash+=m.r;S.mi++;if(S.mi==7){refreshMkt();genTender()}bus.toast(`Objectif atteint : +${money(m.r)}`);bus.changed()}
function offline(){const el=(Date.now()-S.saved)/1000;if(el<60)return 0;const cap=(S.upg.ops?8:2)*3600;const v=Math.max(0,income())*Math.min(el,cap)*.25;S.cash+=v;return v}
