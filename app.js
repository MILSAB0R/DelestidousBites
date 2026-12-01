
(function(){
const PDFW_H=[278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 761, 556, 556, 222, 556, 333, 1000, 556, 556, 333, 1000, 667, 333, 1000, 556, 611, 556, 556, 222, 222, 333, 333, 350, 556, 1000, 333, 1000, 500, 333, 944, 556, 500, 667, 278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 556, 537, 278, 333, 333, 365, 556, 834, 834, 834, 611, 667, 667, 667, 667, 667, 667, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278, 556, 556, 556, 556, 556, 556, 556, 584, 611, 556, 556, 556, 556, 500, 556, 500],PDFW_B=[278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 761, 556, 556, 278, 556, 500, 1000, 556, 556, 333, 1000, 667, 333, 1000, 556, 611, 556, 556, 278, 278, 500, 500, 350, 556, 1000, 333, 1000, 556, 333, 944, 556, 500, 667, 278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 611, 556, 278, 333, 333, 365, 556, 834, 834, 834, 611, 722, 722, 722, 722, 722, 722, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 556, 556, 556, 556, 556, 278, 278, 278, 278, 611, 611, 611, 611, 611, 611, 611, 584, 611, 611, 611, 611, 611, 556, 611, 556];
const {AIS,TY,MOIS,D,R,SO}=window.createRecipeLibrary();
// ===== Générateur PDF autonome (aucune bibliothèque, fonctionne hors ligne) =====
const CPX={};"€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008DŽ\u008F\u0090‘’“”•–—˜™š›œ\u009DžŸ".split("").forEach((ch,i)=>{if(!/[\u0080-\u009F]/.test(ch))CPX[ch]=0x80+i});
// texte -> chaîne d'octets WinAnsi (les emojis et symboles non supportés sont retirés)
function pdfClean(s){s=String(s).replace(/→/g,"->").replace(/≤/g,"<=").replace(/≥/g,">=").replace(/[\u2009\u202F\u00A0\r\n\t]+/g," ");
 let o="";for(const ch of s){const c=ch.codePointAt(0);if((c>=32&&c<127)||(c>=0xA1&&c<=0xFF))o+=ch;else if(CPX[ch]!==undefined)o+=String.fromCharCode(CPX[ch])}
 return o.replace(/ {2,}/g," ")}
const pdfEsc=s=>{let o="";for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);o+=(c===40||c===41||c===92)?"\\"+s[i]:(c<32||c>126)?"\\"+c.toString(8).padStart(3,"0"):s[i]}return o};
const pdfW=(s,f,sz)=>{const t=f===2?PDFW_B:PDFW_H;let w=0;for(let i=0;i<s.length;i++)w+=t[s.charCodeAt(i)-32]||556;return w*sz/1000};
function pdfWrap(s,f,sz,mw){const words=pdfClean(s).trim().split(" ").filter(Boolean),lines=[];let cur="";
 for(let w of words){while(pdfW(w,f,sz)>mw){let k=w.length-1;while(k>1&&pdfW(w.slice(0,k),f,sz)>mw)k--;if(cur){lines.push(cur);cur=""}lines.push(w.slice(0,k));w=w.slice(k)}
  const t=cur?cur+" "+w:w;if(pdfW(t,f,sz)<=mw)cur=t;else{lines.push(cur);cur=w}}
 if(cur)lines.push(cur);return lines.length?lines:[""]}
function mkPdf(){
 const PW=595.28,PH=841.89,M=46,BOT=56,CW=PW-2*M;const pages=[];let c,y;
 const rgb=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255].map(v=>(v/255).toFixed(3)).join(" ")};
 const np=()=>{c=[];pages.push(c);y=PH-M};np();
 const D={PW,PH,M,CW,BOT,
  get y(){return y},set y(v){y=v},newPage:np,
  ensure(h){if(y-h<BOT)np()},
  text(s,x,yy,f,sz,col){c.push(`BT ${rgb(col||"#2d2a26")} rg /F${f} ${sz} Tf ${x.toFixed(2)} ${yy.toFixed(2)} Td (${pdfEsc(s)}) Tj ET`)},
  rect(x,yy,w,h,col){c.push(`${rgb(col)} rg ${x.toFixed(2)} ${yy.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`)},
  frame(x,yy,w,h,col,lw){c.push(`${rgb(col)} RG ${lw||.6} w ${x.toFixed(2)} ${yy.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re S`)},
  hline(x1,x2,yy,col,lw){c.push(`${rgb(col)} RG ${lw||.6} w ${x1.toFixed(2)} ${yy.toFixed(2)} m ${x2.toFixed(2)} ${yy.toFixed(2)} l S`)},
  band(title,sub){D.rect(0,PH-84,PW,84,"#ff7a59");D.rect(0,PH-90,PW,6,"#ffd54f");D.rect(0,PH-92,PW,2,"#2f9e8f");
   D.text(pdfClean(title),M,PH-44,2,24,"#ffffff");if(sub)D.text(pdfClean(sub),M,PH-66,1,11.5,"#fff4e6");y=PH-92-26},
  topbar(){D.rect(0,PH-12,PW,12,"#ff7a59");D.rect(0,PH-14,PW,2,"#ffd54f");y=PH-14-30},
  gap(h){y-=h},
  para(s,o){o=o||{};const f=o.f||1,sz=o.sz||10.5,lh=o.lh||sz*1.4,x=o.x==null?M:o.x,w=o.w==null?CW:o.w;
   pdfWrap(s,f,sz,w).forEach(l=>{D.ensure(lh);y-=lh;D.text(l,x,y+lh*.24,f,sz,o.col)});y-=(o.after||0)},
  h2(s,col){D.ensure(40);y-=12;const t=pdfClean(s).trim();D.text(t,M,y-12,2,13.5,col||"#2f9e8f");y-=17;D.hline(M,PW-M,y-2,"#f0e6d8",1);y-=8},
  li(s,o){o=o||{};const sz=10.5,lh=14.5,ind=o.num!=null?20:16;const lines=pdfWrap(s,1,sz,CW-ind-6);
   lines.forEach((l,k)=>{D.ensure(lh);y-=lh;if(k===0){if(o.num!=null)D.text(o.num+".",M+2,y+3.4,2,sz,"#ff7a59");else D.text(String.fromCharCode(0x95),M+5,y+3.4,2,sz,"#ff7a59")}D.text(l,M+ind,y+3.4,1,sz)})},
  check(s,q){const sz=11,lh=17;const lines=pdfWrap(s,1,sz,CW-110);D.ensure(lh*lines.length);
   lines.forEach((l,k)=>{y-=lh;if(k===0){D.frame(M+2,y+3,9,9,"#2f9e8f",1);D.text(pdfClean(q),M+20,y+4.2,2,sz,"#2d2a26");D.text(l,M+98,y+4.2,1,sz)}else D.text(l,M+98,y+4.2,1,sz)})}
 };
 // construction finale (numérotation : 7+2k = page, 8+2k = contenu)
 D.finish=function(){const n=pages.length;pages.forEach((p,i)=>{const L=pdfClean("La table de la famille"),R="page "+(i+1)+" / "+n;
    p.push(`BT 0.55 0.55 0.55 rg /F1 8 Tf ${M} 28 Td (${pdfEsc(L)}) Tj ET`);p.push(`BT 0.55 0.55 0.55 rg /F1 8 Tf ${(PW-M-pdfW(R,1,8)).toFixed(2)} 28 Td (${pdfEsc(R)}) Tj ET`)});
  const objs=[];const kids=pages.map((_,k)=>(7+2*k)+" 0 R").join(" ");
  objs[1]="<</Type/Catalog/Pages 2 0 R>>";objs[2]=`<</Type/Pages/Kids [${kids}]/Count ${n}>>`;
  objs[3]="<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>";objs[4]="<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>";objs[5]="<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Oblique/Encoding/WinAnsiEncoding>>";
  objs[6]="<</Producer(La table de la famille)>>";
  pages.forEach((p,k)=>{const body=p.join("\n");
   objs[7+2*k]=`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PW} ${PH}]/Resources<</Font<</F1 3 0 R/F2 4 0 R/F3 5 0 R>>>>/Contents ${8+2*k} 0 R>>`;
   objs[8+2*k]=`<</Length ${body.length}>>\nstream\n${body}\nendstream`});
  let out="%PDF-1.4\n";const off=[];for(let k=1;k<objs.length;k++){off[k]=out.length;out+=k+" 0 obj\n"+objs[k]+"\nendobj\n"}
  const xr=out.length;out+="xref\n0 "+objs.length+"\n0000000000 65535 f \n";for(let k=1;k<objs.length;k++)out+=String(off[k]).padStart(10,"0")+" 00000 n \n";
  out+=`trailer\n<</Size ${objs.length}/Root 1 0 R/Info 6 0 R>>\nstartxref\n${xr}\n%%EOF`;
  const u=new Uint8Array(out.length);for(let k=0;k<out.length;k++)u[k]=out.charCodeAt(k)&255;return u};
 return D}
const CAP_VEG=4,CAP_ST=6,CAP_MEAT=3,LUNCH_MAX=30,SOUP_TARGET=2;
const DAYS=["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];
const ENV={eaters:()=>[]};
const norm=s=>(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").trim();
function inMonth(spec,m){if(!spec)return true;return spec.split(",").some(r=>{const[a,b]=r.split("-").map(Number);return a<=b?m>=a&&m<=b:m>=a||m<=b})}
const ALL=R.concat(SO);
ALL.forEach(x=>{x.vk=[...new Set(x.ing.filter(i=>D[i.n].t==="L").map(i=>D[i.n].k))];x.sk=[...new Set(x.ing.filter(i=>D[i.n].t==="F").map(i=>D[i.n].k))];
 x.words=[...new Set(x.ing.flatMap(i=>[norm(i.n),norm(D[i.n].k)]))];
 x.kw=norm(x.k+" "+({viande:"viande",volaille:"volaille viande",poisson:"poisson"}[x.t]||""))});
const RB=Object.fromEntries(ALL.map(x=>[x.id,x]));
const minSoup=Math.min(...SO.map(s=>s.time));
const outSeason=(x,m)=>x?x.ing.filter(i=>!inMonth(D[i.n].s,m)).map(i=>i.n):[];
const outSeasonMeal=(x,s,m)=>outSeason(x,m).concat(outSeason(s,m));
function matches(word,dis){const nd=norm(dis);if(!nd)return false;const cands=[nd];if(/[sx]$/.test(nd))cands.push(nd.slice(0,-1));
 return cands.some(c=>new RegExp("(^|[\\s'’-])"+c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"($|[\\s'’-]|s\\b|x\\b)").test(word))}
// Conflits d'un repas complet (plat + entrée éventuelle) pour les convives du créneau
function conflicts(x,s,sl,i){const ws=x.words.concat(s?s.words:[]);const kws=x.kw.split(" ").concat(x.kw);const out=[];
 ENV.eaters(sl,i).forEach(p=>(p.dis||[]).forEach(dd=>{if(ws.some(w=>matches(w,dd))||kws.some(w=>matches(w,dd)))out.push({p:p.name,f:dd})}));
 const people=new Set(out.map(o=>o.p));
 return{ok:out.length<=1&&people.size<=1,list:out}}
const newCnt=()=>({veg:{},st:{},meat:0});
function addCnt(c,x){x.vk.forEach(k=>c.veg[k]=(c.veg[k]||0)+1);x.sk.forEach(k=>c.st[k]=(c.st[k]||0)+1);if(x.t==="viande")c.meat++}
const capFits=(c,x)=>x.vk.every(k=>(c.veg[k]||0)<CAP_VEG)&&x.sk.every(k=>(c.st[k]||0)<CAP_ST)&&(x.t!=="viande"||c.meat<CAP_MEAT);
const overlap=(x,s)=>!!s&&(s.vk.some(k=>x.vk.includes(k))||s.sk.some(k=>x.sk.includes(k)));
function stats(slots,m){const st={fd:0,vd:0,vl:0,soup:0,meat:0,fish:0,veg:{},st:{},lunchKO:0,nsKO:0,season:0,n:0};
 slots.forEach((s,i)=>{const x=RB[s.r];if(!x)return;const so=s.s?RB[s.s]:null;st.n++;const din=i%2;
  if(x.t==="poisson"){st.fish++;if(din)st.fd++}if(x.t==="vege"){din?st.vd++:st.vl++}if(x.t==="viande")st.meat++;
  if(so)st.soup++;if(!din&&x.time+(so?so.time:0)>LUNCH_MAX)st.lunchKO++;if(x.ns&&!so)st.nsKO++;
  if(!outSeasonMeal(x,so,m).length)st.season++;
  [x,so].forEach(y=>{if(!y)return;y.vk.forEach(k=>st.veg[k]=(st.veg[k]||0)+1);y.sk.forEach(k=>st.st[k]=(st.st[k]||0)+1)})});
 st.vegMax=Math.max(0,...Object.values(st.veg));st.stMax=Math.max(0,...Object.values(st.st));return st}
// règles "plafonds" (ne peuvent qu'empirer en ajoutant des repas) et règles "minimums"
const capFails=st=>{const f=[];if(st.vegMax>CAP_VEG)f.push("veg");if(st.stMax>CAP_ST)f.push("st");if(st.meat>CAP_MEAT)f.push("meat");if(st.lunchKO)f.push("lunch");if(st.nsKO)f.push("ns");return f};
const minFails=st=>{const f=[];if(st.fd<1)f.push("fd");if(st.vd<1)f.push("vd");if(st.vl<1)f.push("vl");if(st.soup<1)f.push("soup");return f};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cleanSlot=(s,keep)=>({...s,ref:s.ref||[],refS:s.refS||[],r:keep?s.r:null,s:keep?(s.s||null):null});
function generate(slots,m){
 for(let pass=0;pass<2;pass++){const strict=pass===0;
 for(let tr=0;tr<600;tr++){const sl=slots.map(s=>cleanSlot(s,s.v&&RB[s.r]));const used=new Set();sl.forEach(s=>{if(s.r){used.add(s.r);if(s.s)used.add(s.s)}});
  const base=capFails(stats(sl,m)); // infractions déjà présentes dans les repas validés (choix de l'utilisateur)
  const c=newCnt();sl.forEach(s=>{if(s.r){addCnt(c,RB[s.r]);if(s.s)addCnt(c,RB[s.s])}});
  const canM=(i,x)=>!used.has(x.id)&&!sl[i].ref.includes(x.id)&&(i%2||(x.time<=LUNCH_MAX&&!(x.ns&&x.time+minSoup>LUNCH_MAX)))&&capFits(c,x)&&(!strict||!outSeason(x,m).length)&&conflicts(x,null,sl[i],i).ok;
  const canS=(i,so)=>{const x=RB[sl[i].r];return!used.has(so.id)&&!sl[i].refS.includes(so.id)&&!overlap(x,so)&&(i%2||x.time+so.time<=LUNCH_MAX)&&capFits(c,so)&&(!strict||!outSeason(so,m).length)&&conflicts(x,so,sl[i],i).ok};
  const putM=(i,x)=>{sl[i].r=x.id;used.add(x.id);addCnt(c,x)};const putS=(i,so)=>{sl[i].s=so.id;used.add(so.id);addCnt(c,so)};
  const free=f=>shuf(sl.map((s,i)=>i).filter(i=>!sl[i].r&&f(i)));
  const req=[[st=>st.fd,i=>i%2,x=>x.t==="poisson"],[st=>st.vd,i=>i%2,x=>x.t==="vege"],[st=>st.vl,i=>!(i%2),x=>x.t==="vege"]];
  let fail=false;
  for(const[has,slotF,recF]of req){if(has(stats(sl,m)))continue;let done=false;for(const i of free(slotF)){const cand=shuf(R.filter(x=>recF(x)&&canM(i,x)));if(cand.length){putM(i,cand[0]);done=true;break}}if(!done){fail=true;break}}
  if(fail)continue;
  for(const i of free(()=>true)){const st=stats(sl,m);const adj=[sl[i-1],sl[i+1]].filter(s=>s&&s.r).map(s=>RB[s.r].t);
   const cand=shuf(R.filter(x=>canM(i,x))).map(x=>({x,p:(adj.includes(x.t)?1:0)+(x.t==="poisson"&&st.fish<2?-0.6:0)+(outSeason(x,m).length?3:0)+Math.random()*0.8})).sort((a,b)=>a.p-b.p);
   if(!cand.length){fail=true;break}putM(i,cand[0].x)}
  if(fail)continue;
  const addSoup=i=>{const cand=shuf(SO.filter(so=>canS(i,so)));if(!cand.length)return false;putS(i,cand[0]);return true};
  for(let i=0;i<14&&!fail;i++)if(sl[i].r&&RB[sl[i].r].ns&&!sl[i].s&&!addSoup(i))fail=true;
  if(fail)continue;
  let n=sl.filter(s=>s.s).length;
  for(const i of shuf(sl.map((s,i)=>i).filter(i=>!sl[i].s&&sl[i].r)).sort((a,b)=>(b%2)-(a%2))){if(n>=SOUP_TARGET)break;if(addSoup(i))n++}
  const st=stats(sl,m);
  if(n<1||minFails(st).length||!capFails(st).every(f=>base.includes(f)))continue;return sl}}
 return null}
// Un remplacement ne doit jamais créer de nouvelle infraction (celles déjà présentes sont tolérées)
function simOK(slots,i,m,x,so){
 if(overlap(x,so))return false;if(i%2===0&&x.time+(so?so.time:0)>LUNCH_MAX)return false;if(x.ns&&!so)return false;
 if(!conflicts(x,so,slots[i],i).ok)return false;
 const sim=slots.map((y,j)=>j===i?{...y,r:x.id,s:so?so.id:null}:y);const st=stats(sim,m),cur=stats(slots,m);
 const f0=capFails(cur).concat(minFails(cur)),f1=capFails(st).concat(minFails(st));
 return f1.every(f=>f0.includes(f))}
// remplace le plat en gardant si possible l'entrée
function replacement(slots,i,m){const s0=slots[i],oldS=s0.s;const used=new Set();slots.forEach((y,j)=>{if(y.r&&j!==i)used.add(y.r);if(y.s&&j!==i)used.add(y.s)});
 const cands=[];
 for(const x of R){if(used.has(x.id)||s0.ref.includes(x.id)||x.id===s0.r)continue;if(i%2===0&&x.time>LUNCH_MAX)continue;
  const opts=[];if(oldS)opts.push(oldS);SO.forEach(o=>{if(o.id!==oldS&&!used.has(o.id)&&!(s0.refS||[]).includes(o.id)&&(oldS||x.ns))opts.push(o.id)});if(!x.ns)opts.push(null);
  for(let r=0;r<opts.length;r++){const so=opts[r]?RB[opts[r]]:null;if(simOK(slots,i,m,x,so)){cands.push({x,so,p:outSeasonMeal(x,so,m).length*3+r*0.6+Math.random()});break}}}
 cands.sort((a,b)=>a.p-b.p);return cands[0]||null}
const SRC=null;
const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KEY="mealPlannerV3",uid=()=>"p"+Math.random().toString(36).slice(2,8);
const DEF=()=>({ver:3,people:[{id:"marianne",name:"Marianne",kind:"femme",age:"",wl:true,dis:[]},{id:"nicolas",name:"Nicolas",kind:"homme",age:"",wl:true,dis:[]},{id:"lily",name:"Lily",kind:"enfant",age:7,wl:false,dis:[]},{id:"charlie",name:"Charlie",kind:"enfant",age:3,wl:false,dis:[]}],weeks:{},off:0,savedAt:0});
let S=null,emb=null,loc=null,old=null;
try{emb=JSON.parse($("#saved-state").textContent)}catch(e){}
try{loc=JSON.parse(localStorage.getItem(KEY))}catch(e){}
try{old=JSON.parse(localStorage.getItem("mealPlannerV2"))}catch(e){}
const okS=x=>x&&Array.isArray(x.people)&&x.people.length;
S=[emb,loc].filter(okS).sort((a,b)=>(b.savedAt||0)-(a.savedAt||0))[0]||(okS(old)?{ver:3,people:old.people,weeks:{},off:0,savedAt:0}:DEF());
function normalize(){S.people.forEach(p=>{if(!p.id)p.id=uid();p.name=String(p.name||"Sans nom");p.dis=Array.isArray(p.dis)?p.dis.map(String):[];if(!["femme","homme","enfant"].includes(p.kind))p.kind="femme";if(p.wl===undefined)p.wl=p.kind!=="enfant"});
 if(S.ver!==3){S.weeks={};S.ver=3}S.weeks=S.weeks||{};S.off=0}
normalize();
const save=()=>{S.savedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function monday(off){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7)+7*off);return d}
const wkey=()=>{const d=monday(S.off);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const month=()=>{const d=monday(S.off);d.setDate(d.getDate()+3);return d.getMonth()+1};
// ---- convives ----
const wkLunch=i=>(i>>1)<5&&i%2===0;
const defPresent=(p,i)=>wkLunch(i)?!!p.wl:true;
const present=(sl,i)=>sl.pa?S.people.filter(p=>sl.pa.includes(p.id)):S.people.filter(p=>defPresent(p,i));
const gcount=sl=>(+sl.g.a||0)+(+sl.g.c||0);
function eatersOf(sl,i){const e=present(sl,i).map(p=>({name:p.name,dis:p.dis||[]}));if(sl.g&&gcount(sl))e.push({name:"Invités",dis:sl.g.dis||[]});return e}
ENV.eaters=eatersOf;
function factor(p){if(p.kind!=="enfant")return 1;const a=+p.age||6;return a>=11?.9:a>=7?.7:a>=4?.6:.5}
const portions=(sl,i)=>present(sl,i).reduce((s,p)=>s+factor(p),0)+(+sl.g.a||0)+(+sl.g.c||0)*.6;
const headcount=(sl,i)=>present(sl,i).length+gcount(sl);
const blank=()=>({r:null,s:null,v:false,ref:[],refS:[],pa:null,g:{a:0,c:0,dis:[]}});
function week(){const k=wkey();let W=S.weeks[k];
 if(!W||!Array.isArray(W.slots)||W.slots.length!==14||W.slots.some(s=>(s.r&&!RB[s.r])||(s.s&&!RB[s.s]))){W=S.weeks[k]={slots:Array.from({length:14},blank)};regen(W,true)}
 W.slots.forEach(s=>{s.ref=s.ref||[];s.refS=s.refS||[];s.g=s.g||{a:0,c:0,dis:[]};s.g.dis=s.g.dis||[];if(s.pa===undefined)s.pa=null});return W}
function regen(W,silent){W.slots.forEach(s=>{if(!s.v){s.ref=[];s.refS=[]}});const sl=generate(W.slots,month());
 if(sl){W.slots=sl;save();if(!silent)toast("Nouvelle semaine proposée ✨");return true}
 toast("Impossible de respecter toutes les règles : trop d'aliments exclus ou de repas validés incompatibles.");return false}
function refuse(i,quiet){const W=week(),s=W.slots[i];if(s.r&&!s.ref.includes(s.r))s.ref.push(s.r);s.v=false;
 let c=replacement(W.slots,i,month());if(!c&&(s.ref.length>1||s.refS.length)){s.ref=s.r?[s.r]:[];s.refS=[];c=replacement(W.slots,i,month())}
 if(!c){if(!quiet)toast("Aucune autre recette compatible pour ce créneau.");return false}
 s.r=c.x.id;s.s=c.so?c.so.id:null;save();if(!quiet){render([i]);toast("Nouvelle proposition : "+c.x.n)}return true}
function starterAction(i,mode){const W=week(),s=W.slots[i],x=RB[s.r],m=month();
 if(mode==="x"){if(x.ns)return toast("Ce plat se mange avec une soupe de légumes en entrée.");if(!simOK(W.slots,i,m,x,null))return toast("Il faut au moins une soupe dans la semaine.");s.s=null;save();render([i]);return}
 const used=new Set();W.slots.forEach(y=>{if(y.r)used.add(y.r);if(y.s)used.add(y.s)});
 const pick=()=>shuf(SO.filter(o=>!used.has(o.id)&&!s.refS.includes(o.id)&&simOK(W.slots,i,m,x,o))).sort((a,b)=>outSeason(a,m).length-outSeason(b,m).length)[0];
 let c=pick();if(!c&&s.refS.length){s.refS=[];c=pick()}
 if(!c)return toast("Aucune soupe compatible pour ce repas.");
 if(s.s)s.refS.push(s.s);s.s=c.id;save();render([i]);toast("Entrée : "+c.n)}
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),3200)}
const fr=v=>String(+v.toFixed(2)).replace(".",",");
function fmtQ(q,u){const pl=(v,s)=>v>1?s+"s":s;
 if(u==="g"||u==="ml"){const v=q>=100?Math.round(q/10)*10:Math.max(5,Math.ceil(q/5)*5);return v>=1000&&u==="g"?fr(v/1000)+" kg":v>=1000?fr(v/1000)+" l":v+" "+u}
 if(u==="u"){const v=Math.ceil(q*2)/2;return fr(v)+" "+pl(v,"pièce")}
 if(u==="cc"||u==="cs"){const v=Math.max(.25,Math.ceil(q*4)/4);return fr(v)+(u==="cc"?" c. à café":" c. à soupe")}
 const v=Math.max(1,Math.ceil(q));return v+" "+pl(v,u)}
const DC=["#ff8a65","#ffb74d","#ffd54f","#81c784","#4fc3f7","#9575cd","#f06292"];
const mealOf=s=>({x:RB[s.r],so:s.s?RB[s.s]:null});
const slotName=i=>DAYS[i>>1]+" "+(i%2?"dîner":"déjeuner");
const hit=(sw,i)=>Array.isArray(sw)?sw.includes(i):sw===i;
function render(swapI,fresh){const W=week(),m=monday(S.off),e=new Date(m);e.setDate(e.getDate()+6);const mo=month();
 $("#wkl").textContent=m.toLocaleDateString("fr-FR",{day:"numeric",month:"short"})+" → "+e.toLocaleDateString("fr-FR",{day:"numeric",month:"short"});
 const names=S.people.map(p=>p.name);$("#sub").textContent=(names.length>1?names.slice(0,-1).join(", ")+" & "+names.at(-1):names[0]||"")+" — bon appétit ! 🎉";
 const st=stats(W.slots,mo);const c=(b,t)=>`<span class="chk ${b?"ok":"ko"}">${b?"✓":"✗"} ${t}</span>`;
 const vmax=Object.entries(st.veg).sort((a,b)=>b[1]-a[1])[0]||["—",0],smax=Object.entries(st.st).sort((a,b)=>b[1]-a[1])[0]||["—",0];
 $("#checks").innerHTML=c(st.fd>=1,"Dîner poisson/mer")+c(st.vd>=1,"Dîner végé")+c(st.vl>=1,"Déjeuner végé")+c(st.soup>=1,"Soupe en entrée ("+st.soup+")")+c(!st.lunchKO,"Déjeuners ≤ 30 min")+
  c(st.vegMax<=CAP_VEG,"Légume max "+vmax[1]+"/4 ("+vmax[0]+")")+c(st.stMax<=CAP_ST,"Féculent max "+smax[1]+"/6 ("+smax[0]+")")+c(st.meat<=CAP_MEAT,"Viande ≤ 3 ("+st.meat+")")+(st.nsKO?c(false,"Plat à servir avec une soupe"):"")+
  `<span class="chk">🌱 ${st.season}/${st.n} de saison (${MOIS[mo-1]})</span><span class="chk">✔ ${W.slots.filter(s=>s.v).length}/14 validés</span>`;
 let h="";for(let d=0;d<7;d++){const dt=new Date(m);dt.setDate(dt.getDate()+d);h+=`<div class="day" style="--dc:${DC[d]};animation-delay:${d*.06}s"><h3>${DAYS[d]} <small>${dt.getDate()}/${dt.getMonth()+1}</small></h3>`;
  for(let k=0;k<2;k++){const i=d*2+k,s=W.slots[i],{x:rc,so}=mealOf(s);if(!rc){h+=`<div class="meal"><div class="ml">${k?"Dîner":"Déjeuner"}</div><div class="acts"><button type="button" class="ib" data-a="no" data-i="${i}">↻ Proposer</button></div></div>`;continue}
   const cf=conflicts(rc,so,s,i).list,os=outSeasonMeal(rc,so,mo),n=headcount(s,i),tm=rc.time+(so?so.time:0);
   h+=`<div class="meal ${s.v?"val":""} ${hit(swapI,i)?"swap":""}" draggable="true" data-slot="${i}" title="Glissez-déposez pour échanger avec un autre repas">
   <div class="ml"><span>${k?"🌙 Dîner":"☀️ Déjeuner"}</span><span>⏱ ${tm} min</span></div>
   ${so?`<div class="course c-s"><div class="cl">🍲 Entrée</div><button type="button" class="mn" data-a="open" data-i="${i}">${esc(so.n)}</button></div>`:""}
   <div class="course c-p"><div class="cl">🍽️ Plat</div><button type="button" class="mn" data-a="open" data-i="${i}">${esc(rc.n)}</button>
   <span class="tag t-${rc.t}">${TY[rc.t][0]} ${TY[rc.t][1]}</span>${os.length?`<span class="tag warn" title="Hors saison : ${esc([...new Set(os)].join(", "))}">hors saison</span>`:'<span class="tag t-saison">🌱 saison</span>'}${rc.ns?'<span class="tag t-soupe">+ soupe requise</span>':""}</div>
   ${cf.length?`<div><span class="tag warn" title="${esc(cf.map(y=>y.p+" : "+y.f).join(", "))}">⚠ toléré : ${esc(cf[0].p)} / ${esc(cf[0].f)}</span></div>`:""}
   <div class="acts"><button type="button" class="ib ok" data-a="ok" data-i="${i}">${s.v?"✔ Validé":"✓ Valider"}</button><button type="button" class="ib no" data-a="no" data-i="${i}" title="Refuser et remplacer" aria-label="Refuser">✕</button><button type="button" class="ib" data-a="conv" data-i="${i}" title="Modifier les convives" aria-label="Convives">👥 ${n}</button><button type="button" class="ib" data-a="mv" data-i="${i}" title="Échanger avec un autre repas" aria-label="Échanger">⇄</button>${so?`<button type="button" class="ib sm" data-a="rs" data-i="${i}" title="Changer l'entrée" aria-label="Changer l'entrée">🍲↻</button><button type="button" class="ib sm" data-a="xs" data-i="${i}" title="Retirer l'entrée" aria-label="Retirer l'entrée">🍲✕</button>`:`<button type="button" class="ib sm" data-a="as" data-i="${i}" title="Ajouter une soupe en entrée" aria-label="Ajouter une entrée">+🍲</button>`}</div></div>`}
  h+="</div>"}$("#grid").className="grid"+(fresh?" anim":"");$("#grid").innerHTML=h;renderShop()}
function convNames(s,i){const n=present(s,i).map(p=>p.name);if(gcount(s))n.push(gcount(s)+" invité"+(gcount(s)>1?"s":""));return n.join(", ")||"aucun convive"}
function recBlock(rc,n,label){const base=rc.ing.filter(x=>D[x.n].t!=="A"),sea=rc.ing.filter(x=>D[x.n].t==="A");
 return `<h3>${label} : ${esc(rc.n)}</h3><p style="margin:2px 0">⏱ ${rc.time} min</p><h4>Ingrédients</h4><ul>${base.map(x=>`<li>${fmtQ(x.q*n,x.u)} – ${esc(x.n)}</li>`).join("")}</ul><h4>Assaisonnement</h4><ul>${sea.map(x=>`<li>${fmtQ(x.q*n,x.u)} – ${esc(x.n)}</li>`).join("")}</ul><h4>Préparation</h4><ol>${rc.st.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`}
function recipeHTML(i){const W=week(),s=W.slots[i],{x:rc,so}=mealOf(s),n=portions(s,i);
 if(n<=0)return `<h2>${esc(rc.n)}</h2><p>Aucun convive pour ce repas.</p>`;
 return `<h2>${so?"🍲 + ":""}${TY[rc.t][0]} ${esc(rc.n)}</h2><p>${slotName(i)} · ${fr(n)} portions adultes · 👥 ${esc(convNames(s,i))}</p>
 ${so?recBlock(so,n,"Entrée"):""}${recBlock(rc,n,"Plat")}
 <p style="color:#7a736a;font-size:.9em">${rc.ns?"🥗 Ce plat n'apporte pas de légume : l'entrée de soupe complète le repas. ":""}🥛🍎 Pour l'équilibre du repas : compléter avec un laitage et un fruit de saison. Épicer à l'assiette pour les plus jeunes.</p>`}
function openModal(html){$("#modal").innerHTML=html;$("#ov").classList.add("on")}
function close(){$("#ov").classList.remove("on")}
function openRecipe(i){openModal(recipeHTML(i)+`<div class="row"><button type="button" class="btn p" id="pdfR">📄 Export PDF</button><div class="sp"></div><button type="button" class="btn" id="cl">Fermer</button></div>`);
 $("#pdfR").addEventListener("click",()=>pdfRecipe(i));$("#cl").addEventListener("click",close)}
const clampN=v=>Math.max(0,Math.min(20,parseInt(v)||0));
function convives(i){const s=week().slots[i];const tmp=new Set(present(s,i).map(p=>p.id));const g={a:+s.g.a||0,c:+s.g.c||0,dis:(s.g.dis||[]).slice()};
 const draw=()=>{openModal(`<h2>👥 Convives – ${slotName(i)}</h2>
 <p style="color:var(--mut);margin-top:0">Par défaut : toute la famille aux dîners et aux déjeuners du week-end ; ${S.people.filter(p=>p.wl).map(p=>esc(p.name)).join(" et ")||"personne"} aux déjeuners en semaine.</p>
 ${S.people.map(p=>`<label class="pl"><input type="checkbox" data-pid="${p.id}" ${tmp.has(p.id)?"checked":""}> <b>${esc(p.name)}</b> <span style="color:var(--mut)">${p.kind==="enfant"?"enfant"+(p.age?" · "+p.age+" ans":""):"adulte"}</span></label>`).join("")}
 <h4 style="margin:14px 0 6px">Invités (profil adaptable)</h4>
 <div class="row"><label>Adultes <input type="number" min="0" max="20" id="ga" value="${g.a}" style="width:70px"></label><label>Enfants <input type="number" min="0" max="20" id="gc" value="${g.c}" style="width:70px"></label></div>
 <p style="margin-bottom:4px">Aliments / épices non souhaités par les invités :</p><div>${g.dis.map((d,j)=>`<span class="chip">${esc(d)} <b data-j="${j}" role="button" aria-label="Retirer">×</b></span>`).join("")||"<i>aucun</i>"}</div>
 <div class="row" style="margin-top:8px"><input list="foods" id="gd" placeholder="ex. cumin, champignons"><button type="button" class="btn" id="gadd">Ajouter</button></div>
 <div class="row" style="margin-top:16px"><button type="button" class="btn" id="grs">↺ Par défaut</button><div class="sp"></div><button type="button" class="btn" id="gcl">Annuler</button><button type="button" class="btn p" id="gok">Enregistrer</button></div>`);
 const sync=()=>{g.a=clampN($("#ga").value);g.c=clampN($("#gc").value);$("#modal").querySelectorAll("[data-pid]").forEach(c=>c.checked?tmp.add(c.dataset.pid):tmp.delete(c.dataset.pid))};
 $("#modal").querySelectorAll(".chip b").forEach(b=>b.addEventListener("click",()=>{sync();g.dis.splice(+b.dataset.j,1);draw()}));
 const add=()=>{sync();const v=$("#gd").value.trim();if(v){g.dis.push(v);draw()}};$("#gadd").addEventListener("click",add);$("#gd").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();add()}});
 $("#grs").addEventListener("click",()=>{tmp.clear();S.people.filter(p=>defPresent(p,i)).forEach(p=>tmp.add(p.id));g.a=0;g.c=0;g.dis=[];draw()});
 $("#gcl").addEventListener("click",close);
 $("#gok").addEventListener("click",()=>{sync();if(!tmp.size&&!g.a&&!g.c)return toast("Il faut au moins un convive.");
  const def=S.people.filter(p=>defPresent(p,i)).map(p=>p.id);const sel=S.people.filter(p=>tmp.has(p.id)).map(p=>p.id);
  s.pa=(sel.length===def.length&&sel.every(id=>def.includes(id)))?null:sel;s.g={a:g.a,c:g.c,dis:g.dis};save();close();
  const{x,so}=mealOf(s);if(!conflicts(x,so,s,i).ok){toast("Le repas ne convient plus à ces convives : nouvelle proposition.");refuse(i)}else render([i])})};draw()}
// ---- Échange de repas (glisser-déposer ou bouton ⇄) ----
function swapWarnings(a,b){const W=week(),m=month(),out=[];const sim=W.slots.map(s=>({...s}));
 ["r","s","v"].forEach(k=>{const t=sim[a][k];sim[a][k]=sim[b][k];sim[b][k]=t});
 [a,b].forEach(i=>{const s=sim[i],x=RB[s.r];if(!x)return;const so=s.s?RB[s.s]:null,tm=x.time+(so?so.time:0);
  if(i%2===0&&tm>LUNCH_MAX)out.push(`« ${x.n} » demande ${tm} min de préparation${so?" (entrée comprise)":""} : un déjeuner est prévu pour ${LUNCH_MAX} min maximum (${slotName(i)}).`);
  const cf=conflicts(x,so,s,i);if(!cf.ok)out.push(`« ${x.n} » ne convient pas à tous les convives du ${slotName(i)} : ${cf.list.map(y=>y.p+" n'aime pas "+y.f).join(" ; ")}.`)});
 const L={fd:"Il n'y aurait plus de dîner poisson / fruits de mer cette semaine.",vd:"Il n'y aurait plus de dîner végétarien cette semaine.",vl:"Il n'y aurait plus de déjeuner végétarien cette semaine."};
 const before=minFails(stats(W.slots,m)),after=minFails(stats(sim,m));after.filter(f=>!before.includes(f)&&L[f]).forEach(f=>out.push(L[f]));return out}
function doSwap(a,b){const W=week();["r","s","v"].forEach(k=>{const t=W.slots[a][k];W.slots[a][k]=W.slots[b][k];W.slots[b][k]=t});save();render([a,b]);
 toast("Repas échangés : "+slotName(a)+" ⇄ "+slotName(b))}
function requestSwap(a,b){if(a===b)return;const W=week();if(!W.slots[a].r||!W.slots[b].r)return;const w=swapWarnings(a,b);if(!w.length)return doSwap(a,b);
 openModal(`<h2>⚠️ Échange à confirmer</h2><p>Vous déplacez <b>${esc(RB[W.slots[a].r].n)}</b> (${slotName(a)}) vers le <b>${slotName(b)}</b>, et <b>${esc(RB[W.slots[b].r].n)}</b> prend sa place.</p><ul class="warns">${w.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="row" style="margin-top:14px"><div class="sp"></div><button type="button" class="btn" id="swNo">Annuler</button><button type="button" class="btn a" id="swYes">Échanger quand même</button></div>`);
 $("#swNo").addEventListener("click",close);$("#swYes").addEventListener("click",()=>{close();doSwap(a,b)})}
function swapPicker(i){const W=week();let h=`<h2>⇄ Échanger « ${esc(RB[W.slots[i].r].n)} »</h2><p style="color:var(--mut);margin-top:0">${slotName(i)} — choisissez le créneau avec lequel l'échanger :</p><div style="max-height:55vh;overflow:auto">`;
 for(let j=0;j<14;j++){if(j===i||!W.slots[j].r)continue;h+=`<button type="button" class="btn pick" data-to="${j}"><b>${slotName(j)}</b> — ${esc(RB[W.slots[j].r].n)}</button>`}
 openModal(h+`</div><div class="row" style="margin-top:12px"><div class="sp"></div><button type="button" class="btn" id="cl">Annuler</button></div>`);
 $("#cl").addEventListener("click",close);$("#modal").querySelectorAll("[data-to]").forEach(b=>b.addEventListener("click",()=>{close();requestSwap(i,+b.dataset.to)}))}
$("#ov").addEventListener("click",e=>{if(e.target.id==="ov")close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
$("#grid").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const i=+b.dataset.i,a=b.dataset.a,W=week();
 if(a==="open")openRecipe(i);if(a==="ok"){W.slots[i].v=!W.slots[i].v;save();render()}if(a==="no")refuse(i);if(a==="conv")convives(i);if(a==="mv")swapPicker(i);
 if(a==="rs"||a==="as")starterAction(i,"c");if(a==="xs")starterAction(i,"x")});
// glisser-déposer
let dragFrom=null,lastOver=null;const G=$("#grid");
const slotEl=t=>t&&t.closest?t.closest(".meal[data-slot]"):null;
const clearDnd=()=>{G.querySelectorAll(".dragging,.over").forEach(x=>x.classList.remove("dragging","over"));lastOver=null};
G.addEventListener("dragstart",e=>{const m=slotEl(e.target);if(!m)return;dragFrom=+m.dataset.slot;e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",String(dragFrom))}catch(_){}m.classList.add("dragging")});
G.addEventListener("dragend",()=>{dragFrom=null;clearDnd()});
G.addEventListener("dragover",e=>{const m=slotEl(e.target);if(!m||dragFrom==null)return;e.preventDefault();e.dataTransfer.dropEffect="move";if(lastOver!==m){if(lastOver)lastOver.classList.remove("over");if(+m.dataset.slot!==dragFrom)m.classList.add("over");lastOver=m}});
G.addEventListener("drop",e=>{const m=slotEl(e.target);if(!m||dragFrom==null)return;e.preventDefault();const from=dragFrom,to=+m.dataset.slot;dragFrom=null;clearDnd();requestSwap(from,to)});
const AV={femme:"👩",homme:"👨",enfant:"🧒"};
function renderPeople(){$("#people").innerHTML=S.people.map((p,k)=>`<div class="person" style="animation-delay:${k*.05}s"><div class="av" aria-hidden="true">${p.kind==="enfant"?(+p.age<=4?"👶":"🧒"):AV[p.kind]}</div><div>
 <div class="row"><input value="${esc(p.name)}" data-k="${k}" data-f="name" aria-label="Prénom" style="font-weight:700"><select data-k="${k}" data-f="kind" aria-label="Profil">${["femme","homme","enfant"].map(o=>`<option value="${o}" ${p.kind===o?"selected":""}>${o==="enfant"?"Enfant":"Adulte "+o}</option>`).join("")}</select>
 ${p.kind==="enfant"?`<label>Âge <input type="number" min="1" max="17" value="${p.age||""}" data-k="${k}" data-f="age" style="width:64px"></label>`:""}
 <label><input type="checkbox" data-k="${k}" data-f="wl" ${p.wl?"checked":""}> Présent·e aux déjeuners en semaine</label></div>
 <div style="margin-top:8px">N'aime pas : ${p.dis.map((d,j)=>`<span class="chip">${esc(d)} <b data-k="${k}" data-j="${j}" role="button" aria-label="Retirer">×</b></span>`).join("")||"<i style='color:var(--mut)'>rien, tout est bon ! 😋</i>"}</div>
 <div class="row" style="margin-top:6px"><input list="foods" placeholder="Choisir un aliment dans la liste…" id="d${k}" aria-label="Aliment non aimé"><button type="button" class="btn" data-add="${k}">Ajouter</button></div></div>
 <div><button type="button" class="ib no" style="opacity:.65" data-del="${k}" title="Retirer la personne" aria-label="Retirer la personne">🗑</button></div></div>`).join("")}
$("#people").addEventListener("change",e=>{const t=e.target,k=t.dataset.k;if(k==null||!t.dataset.f)return;let v=t.type==="checkbox"?t.checked:t.value;if(t.dataset.f==="age")v=Math.max(1,Math.min(17,parseInt(v)||1));if(t.dataset.f==="name"&&!String(v).trim())v="Sans nom";S.people[k][t.dataset.f]=v;save();renderPeople();recheckAll()});
$("#people").addEventListener("click",e=>{const t=e.target;if(t.dataset.add!=null){const input=$("#d"+t.dataset.add);const v=input.value.trim();const food=Object.keys(D).find(n=>norm(n)===norm(v));if(!food){input.setCustomValidity("Choisis un aliment présent dans la liste de suggestions.");input.reportValidity();input.addEventListener("input",()=>input.setCustomValidity(""),{once:true});return;}if(S.people[t.dataset.add].dis.some(n=>norm(n)===norm(food))){toast("Cet aliment figure déjà dans les exclusions.");return;}S.people[t.dataset.add].dis.push(food);save();renderPeople();recheckAll()}
 if(t.tagName==="B"&&t.dataset.j!=null){S.people[t.dataset.k].dis.splice(+t.dataset.j,1);save();renderPeople();recheckAll()}
 if(t.dataset.del!=null){if(S.people.length<=1)return toast("Au moins une personne est nécessaire.");if(!window.confirm("Supprimer définitivement « "+S.people[+t.dataset.del].name+" » de la famille ? Cette action est difficile à annuler."))return;S.people.splice(+t.dataset.del,1);save();renderPeople();recheckAll()}});
$("#people").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id&&/^d\d+$/.test(e.target.id)){e.preventDefault();e.target.nextElementSibling.click()}});
function recheckAll(){const W=week();let n=0;W.slots.forEach((s,i)=>{const{x,so}=mealOf(s);if(x&&!conflicts(x,so,s,i).ok){n++;refuse(i,true)}});render();if(n)toast(n+" repas remplacé(s) pour respecter les goûts de chacun.")}
$("#addP").addEventListener("click",()=>{S.people.push({id:uid(),name:"Nouvelle personne",kind:"femme",age:"",wl:false,dis:[]});save();renderPeople();render()});
function shopList(){const W=week(),only=$("#onlyVal").checked,m={};W.slots.forEach((s,i)=>{if(!s.r||(only&&!s.v))return;const n=portions(s,i);if(n<=0)return;[RB[s.r],s.s&&RB[s.s]].forEach(rc=>rc&&rc.ing.forEach(x=>{const k=x.n+"|"+x.u;m[k]=m[k]||{n:x.n,u:x.u,a:D[x.n].a,q:0};m[k].q+=x.q*n}))});
 const g={};Object.values(m).sort((a,b)=>a.n.localeCompare(b.n,"fr")).forEach(x=>(g[x.a]=g[x.a]||[]).push(x));return g}
const done=new Set();
function renderShop(){const g=shopList();const ks=Object.keys(AIS).filter(k=>g[k]);$("#shop").innerHTML=ks.length?ks.map(k=>`<div class="aisle"><h4>${AIS[k]}</h4>${g[k].map(x=>{const id=k+x.n+x.u;return `<label class="it ${done.has(id)?"done":""}"><input type="checkbox" data-id="${esc(id)}" ${done.has(id)?"checked":""}><span><b>${fmtQ(x.q,x.u)}</b> – ${esc(x.n)}</span></label>`}).join("")}</div>`).join(""):"<p><i>Aucun repas sélectionné.</i></p>"}
$("#shop").addEventListener("change",e=>{const id=e.target.dataset.id;if(!id)return;e.target.checked?done.add(id):done.delete(id);e.target.closest(".it").classList.toggle("done")});
$("#onlyVal").addEventListener("change",renderShop);
// ---- Exports PDF (génération directe, sans passer par l'impression du navigateur) ----
let dlTimer;
function savePdf(name,doc){let bytes;try{bytes=doc.finish()}catch(err){console.error(err);return toast("Erreur lors de la création du PDF.")}
 const url=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));
 try{const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()}catch(e){}
 const box=$("#dl");box.innerHTML=`📄 <b>${esc(name)}</b> est prêt.<br>Si le téléchargement ne démarre pas : <a href="${url}" download="${esc(name)}" target="_blank" rel="noopener">cliquez ici</a>.`;box.classList.add("on");clearTimeout(dlTimer);dlTimer=setTimeout(()=>box.classList.remove("on"),15000)}
const pdfWk=()=>wkey().replace(/-(\d)(?=-|$)/g,"-0$1");
function pdfCourse(doc,rc,n,label,col){doc.ensure(70);doc.gap(10);doc.para(label+" : "+rc.n,{f:2,sz:14,col,after:1});doc.para("Temps total : "+rc.time+" min",{sz:9.5,col:"#7a736a",after:3});
 const base=rc.ing.filter(x=>D[x.n].t!=="A"),sea=rc.ing.filter(x=>D[x.n].t==="A");
 doc.para("Ingrédients",{f:2,sz:11,after:1});base.forEach(x=>doc.li(fmtQ(x.q*n,x.u)+" - "+x.n));
 if(sea.length){doc.gap(4);doc.para("Assaisonnement",{f:2,sz:11,after:1});sea.forEach(x=>doc.li(fmtQ(x.q*n,x.u)+" - "+x.n))}
 doc.gap(4);doc.para("Préparation",{f:2,sz:11,after:1});rc.st.forEach((t,k)=>doc.li(t,{num:k+1}))}
function pdfRecipeInto(doc,i){const W=week(),s=W.slots[i],{x,so}=mealOf(s),n=portions(s,i);doc.topbar();
 doc.para(x.n,{f:2,sz:19,lh:24,after:3});doc.para(slotName(i).replace(/^./,c=>c.toUpperCase())+"  ·  "+fr(n)+" portions adultes",{col:"#7a736a",after:0});doc.para("Convives : "+convNames(s,i),{col:"#7a736a",after:4});
 if(so)pdfCourse(doc,so,n,"Entrée","#9c6ade");pdfCourse(doc,x,n,so?"Plat":"Recette","#ff7a59");
 doc.gap(10);doc.para((x.ns?"Ce plat n'apporte pas de légume : l'entrée de soupe complète le repas. ":"")+"Pour l'équilibre du repas : compléter avec un laitage et un fruit de saison. Épicer à l'assiette pour les plus jeunes.",{f:3,sz:9.5,col:"#7a736a"})}
function pdfRecipe(i){const s=week().slots[i];if(portions(s,i)<=0)return toast("Aucun convive pour ce repas.");const doc=mkPdf();pdfRecipeInto(doc,i);
 savePdf("recette-"+pdfWk()+"-"+DAYS[i>>1].toLowerCase()+(i%2?"-diner":"-dejeuner")+".pdf",doc)}
function pdfMenu(){const W=week(),doc=mkPdf(),M=doc.M;doc.band("Menu de la semaine","Semaine du "+$("#wkl").textContent+"   ·   "+S.people.map(p=>p.name).join(", "));
 const cw0=78,cw=(doc.CW-cw0)/2,pad=7,LH=12.5;
 const head=()=>{doc.ensure(26);const yy=doc.y;doc.rect(M,yy-20,doc.CW,20,"#fff1e3");doc.text("Jour",M+pad,yy-14,2,10,"#9a6a3e");doc.text("Déjeuner",M+cw0+pad,yy-14,2,10,"#9a6a3e");doc.text("Dîner",M+cw0+cw+pad,yy-14,2,10,"#9a6a3e");doc.y=yy-20};
 head();
 for(let d=0;d<7;d++){const cells=[0,1].map(k=>{const i=d*2+k,s=W.slots[i];const L=[];if(!s.r){L.push({t:"-",f:1,sz:10});return L}
   const{x,so}=mealOf(s);if(so)pdfWrap("Entrée : "+so.n,3,9.5,cw-2*pad).forEach(t=>L.push({t,f:3,sz:9.5,col:"#7b4fc2"}));
   pdfWrap(x.n+(s.v?"  (validé)":""),2,10.5,cw-2*pad).forEach(t=>L.push({t,f:2,sz:10.5,col:"#2d2a26"}));
   pdfWrap(TY[x.t][1]+"  ·  "+(x.time+(so?so.time:0))+" min",1,8.5,cw-2*pad).forEach(t=>L.push({t,f:1,sz:8.5,col:"#7a736a"}));
   pdfWrap("Convives : "+convNames(s,i),1,8.5,cw-2*pad).forEach(t=>L.push({t,f:1,sz:8.5,col:"#7a736a"}));return L});
  const rowH=Math.max(...cells.map(L=>L.length*LH))+2*pad;
  if(doc.y-rowH<doc.BOT){doc.newPage();doc.y=doc.PH-doc.M;head()}
  const top=doc.y,bot=top-rowH;doc.rect(M,bot,5,rowH,DC[d]);doc.frame(M,bot,doc.CW,rowH,"#f0e6d8",.8);doc.rect(M+cw0,bot,.6,rowH,"#f0e6d8");
  doc.text(DAYS[d],M+pad+4,top-pad-10,2,11);const dt=new Date(monday(S.off));dt.setDate(dt.getDate()+d);doc.text(dt.getDate()+"/"+(dt.getMonth()+1),M+pad+4,top-pad-23,1,9,"#7a736a");
  cells.forEach((L,k)=>{const x0=M+cw0+k*cw;let yy=top-pad;L.forEach(l=>{yy-=LH;doc.text(l.t,x0+pad,yy+3,l.f,l.sz,l.col)});doc.rect(x0,bot,.6,rowH,"#f0e6d8")});
  doc.y=bot}
 doc.gap(10);doc.para("Les recettes détaillées (ingrédients, assaisonnement, préparation) suivent, une par page.",{f:3,sz:9.5,col:"#7a736a"});
 W.slots.forEach((s,i)=>{if(s.r&&portions(s,i)>0){doc.newPage();pdfRecipeInto(doc,i)}});
 savePdf("menu-semaine-"+pdfWk()+".pdf",doc)}
function pdfShop(){const g=shopList(),doc=mkPdf(),keys=Object.keys(AIS).filter(k=>g[k]);doc.band("Liste de courses","Semaine du "+$("#wkl").textContent+"   ·   "+S.people.map(p=>p.name).join(", ")+($("#onlyVal").checked?"   ·   repas validés uniquement":""));
 if(!keys.length)doc.para("Aucun repas sélectionné.",{f:3});
 keys.forEach(k=>{doc.h2(AIS[k]);g[k].forEach(x=>doc.check(x.n,fmtQ(x.q,x.u)))});
 savePdf("liste-de-courses-"+pdfWk()+".pdf",doc)}
$("#pdfShop").addEventListener("click",pdfShop);$("#pdfMenu").addEventListener("click",pdfMenu);
$("#regen").addEventListener("click",()=>{if(regen(week()))render(undefined,true)});
$("#prev").addEventListener("click",()=>{S.off--;render(undefined,true)});$("#next").addEventListener("click",()=>{S.off++;render(undefined,true)});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===b));["week","fam","shop"].forEach(v=>$("#v-"+v).hidden=v!==b.dataset.v)}));
// ---- Enregistrement ----
function download(name,text,type){try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);return true}catch(e){toast("Téléchargement impossible dans cet affichage : ouvrez la page dans votre navigateur.");return false}}
async function pageWithState(){
 save();const files=await Promise.all(['style.css','recipes.js','app.js'].map(async f=>{const r=await fetch('./'+f);if(!r.ok)throw Error(f);return r.text()}));
 const doc=document.documentElement.cloneNode(true);
 doc.querySelectorAll('link[rel="stylesheet"],link[rel="manifest"],link[rel="apple-touch-icon"],script[src],#pwa-register').forEach(e=>e.remove());
 doc.querySelector('#saved-state').textContent=JSON.stringify(S).replace(/</g,'\u003c');
 const style=document.createElement('style');style.textContent=files[0];doc.head.appendChild(style);
 for(const code of files.slice(1)){const script=document.createElement('script');script.textContent=code.replace(/<\/script/gi,'<\/script');doc.body.appendChild(script)}
 return '<!DOCTYPE html>\n'+doc.outerHTML;
}
function saveMenu(){openModal(`<h2>💾 Enregistrer</h2><p class="note">Les préférences sont déjà mémorisées automatiquement dans ce navigateur. Pour les retrouver partout (autre ordinateur, téléphone, partage), enregistrez la page : elle se rouvrira directement avec les goûts de chacun et vos menus.</p>
 <div class="row" style="margin:12px 0"><button type="button" class="btn p" id="sv1">💾 Enregistrer la page avec nos préférences (.html)</button></div>
 <div class="row"><button type="button" class="btn" id="sv2">⬇ Exporter les préférences (.json)</button><button type="button" class="btn" id="sv3">⬆ Importer des préférences</button></div>
 <div class="row" style="margin-top:16px"><div class="sp"></div><button type="button" class="btn" id="cl">Fermer</button></div>`);
 $("#sv1").addEventListener("click",()=>{pageWithState().then(html=>{if(download("la-table-de-la-famille.html",html,"text/html"))toast("Page enregistrée ✔")}).catch(()=>toast("Export indisponible hors connexion"))});
 $("#sv2").addEventListener("click",()=>{save();if(download("preferences-famille.json",JSON.stringify({ver:3,people:S.people,weeks:S.weeks,savedAt:S.savedAt},null,2),"application/json"))toast("Préférences exportées ✔")});
 $("#sv3").addEventListener("click",()=>$("#fileIn").click());$("#cl").addEventListener("click",close)}
$("#saveBtn").addEventListener("click",saveMenu);$("#saveBtn2").addEventListener("click",saveMenu);
$("#fileIn").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const o=JSON.parse(rd.result);if(!Array.isArray(o.people))throw 0;
 S.people=o.people.map(p=>({id:p.id,name:p.name,kind:p.kind,age:p.age||"",wl:p.wl,dis:p.dis}));S.weeks=(o.ver===3&&o.weeks&&typeof o.weeks==="object")?o.weeks:{};normalize();
 save();close();renderPeople();render();toast("Préférences importées ✔")}catch(err){toast("Fichier non reconnu.")}};rd.readAsText(f);e.target.value=""});
// ---- Décor ----
const EM=["🥕","🍓","🍋","🥦","🧀","🍅","🥐","🍇","🎈","🌻","🍎","🎉","🥖","🍰","🧁","🌈"];
$("#deco").innerHTML=Array.from({length:16},(_,i)=>`<span style="left:${(i*6.3+Math.random()*4)%100}%;font-size:${22+Math.random()*20}px;animation-duration:${18+Math.random()*16}s;animation-delay:-${Math.random()*30}s">${EM[i%EM.length]}</span>`).join("");
const BC=["#fff","#4fc3f7","#81c784","#f06292","#9575cd","#ffee58"];$("#bunting").innerHTML=Array.from({length:24},(_,i)=>`<i style="background:${BC[i%BC.length]};animation-delay:${-i*.25}s"></i>`).join("");
$("#foods").innerHTML=Object.keys(D).concat(["poisson","fruits de mer","viande","porc","boeuf","volaille","poulet","canard","veau","épices"]).sort((a,b)=>a.localeCompare(b,"fr")).map(f=>`<option value="${esc(f)}">`).join("");
renderPeople();render(undefined,true);
})();
