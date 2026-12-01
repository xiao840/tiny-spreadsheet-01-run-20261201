import{readdirSync as G,readFileSync as H,writeFileSync as J,mkdirSync as K}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const E=c=>({e:c}),ie=v=>v&&v.e,EP=Date.UTC(1899,11,30);
const eV=E('#VALUE!'),eD=E('#DIV/0!'),eN=E('#NUM!'),eR=E('#REF!'),eA=E('#N/A'),eM=E('#NAME?'),eC=E('#CIRC!');
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
 const t=[];let m,i=0;
 for(R.lastIndex=0;m=R.exec(s);)t.push(m);
 const o=v=>t[i]?.[5]===v;
 const pr=()=>{
  const x=t[i++];
  if(x[1])return['l',+x[1]];
  if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
  if(x[3]){const v=x[3].replaceAll('$','').split(':'),a=at(v[0]),c=at(v[1]||v[0]);return['g',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]}
  if(x[4]){const w=x[4].toUpperCase();
   if(!o('('))return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['m',w];
   const a=[];for(i++;!o(')');o(',')&&i++)a.push(ex(0));i++;return['f',w,...a]}
  const z=ex(0);return i++,z};
 const un=()=>o('-')||o('+')?['u',t[i++][5],un()]:pr();
 const pc=()=>{let a=un();for(;o('%');i++)a=['u','%',a];return a};
 const ex=p=>{let a=p===5?pc():ex(p+1);while(p<5&&t[i]&&[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']][p].includes(t[i][5]))a=['b',t[i++][5],a,ex(p+1)];return a};
 return ex(0);
}
function W(text){
 const M=new Map(),Q=[];
 for(const L of text.split('\n'))if(L){
  const[f,s]=L.split('\t'),[c,r]=at(f),x={c,r,f};
  if(s[0]==='='){x.a=P(s.slice(1));Q.push(x)}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  M.set(r*32+c,x);
 }
 const dp=x=>{const o=[];const w=n=>{if(n[0]==='g'){for(const y of Q)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.push(y)}else n.slice(2).forEach(w)};w(x.a);return o};
 const Y=new Set();
 for(const f of Q){const s=new Set([f]),q=[f];let h=0;
  while(q.length&&!h){const w=q.pop();for(const d of dp(w)){if(d===f)h=1;else if(!s.has(d))s.add(d),q.push(d)}}
  h&&Y.add(f)}
 const N=v=>{if(typeof v!=='string')return typeof v==='number'?v:v===null?0:ie(v)?v:v?1:0;const m=/^\s*([+-]?\d+(\.\d+)?)\s*(%?)\s*$/.exec(v);return m?+m[1]/(m[3]?100:1):eV};
 const T=v=>{if(typeof v!=='number')return typeof v==='string'?v:v===null?'':ie(v)?v:v?'TRUE':'FALSE';return+v.toPrecision(15)+''};
 const B=v=>{if(typeof v!=='string')return v===null?false:ie(v)?v:typeof v==='number'?v!==0:v;return v==='TRUE'?1:v==='FALSE'?0:eV};
 const fin=v=>isFinite(v)?v:eN;
 const nu=v=>typeof v==='number';
 const rk=v=>nu(v)?0:typeof v==='string'?1:2;
 const ord=(a,b)=>{
  if(a===null)a=nu(b)?0:typeof b==='string'?'':!1;
  if(b===null)b=nu(a)?0:typeof a==='string'?'':!1;
  const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
  if(x===1)a=a.toLowerCase(),b=b.toLowerCase();
  return a<b?-1:a>b?1:0};
 const gv=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return eC;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
 const rc=n=>n[0]==='g'?n.slice(1):null;
 const cells=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
 const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cells(q)){if(ie(v))return v;if(nu(v))o.push(v)}}else{const v=N(ev(n));if(ie(v))return v;o.push(v)}}return o};
 const lk=(v,l,t)=>{let f=-1,k=-1;const q=rk(v);for(const x of l){k++;if(x===null||ie(x)||rk(x)!==q)continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
 const ct=(a,l,h)=>a.length>=l&&a.length<=h;
 const ia=(a,i)=>{const v=N(ev(a[i]));return ie(v)?v:Math.trunc(v)};
 const sm=x=>x.reduce((s,y)=>s+y,0);
 const ag=(a,f)=>{const x=nums(a);return ie(x)?x:f(x)};
 const side=(a,l)=>{if(!ct(a,1,2))return eV;const t=T(ev(a[0]));if(ie(t))return t;const n=a.length===2?ia(a,1):1;if(ie(n))return n;if(n<0)return eV;return l?t.slice(0,n):n?t.slice(-n):''};
 const part=(a,k)=>{if(!ct(a,1,1))return eV;let n=N(ev(a[0]));if(ie(n))return n;n=Math.floor(n);if(n<61||n>2958465)return eN;const g=new Date(EP+n*864e5);return k===0?g.getUTCFullYear():k===1?g.getUTCMonth()+1:g.getUTCDate()};
 const F={
  SUM:a=>ag(a,x=>fin(sm(x))),
  AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):eD),
  MIN:a=>ag(a,x=>x.length?x.reduce((m,y)=>y<m?y:m):0),
  MAX:a=>ag(a,x=>x.length?x.reduce((m,y)=>y>m?y:m):0),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cells(q))if(nu(v))n++}else{const v=ev(x);if(nu(v))n++;else if(typeof v==='boolean')n++;else if(typeof v==='string'&&!ie(N(v)))n++}}return n},
  IF:a=>{if(!ct(a,2,3))return eV;const c=B(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
  VLOOKUP:a=>{if(!ct(a,3,4))return eV;const v=ev(a[0]);if(ie(v))return v;if(v===null)return eA;const q=rc(a[1]);if(!q)return eV;const c=ia(a,2);if(ie(c))return c;const p=a.length===4?B(ev(a[3])):true;if(ie(p))return p;if(c<1)return eV;if(c>q[2]-q[0]+1)return eR;const k=lk(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?eA:gv(q[0]+c-1,q[1]+k)},
  INDEX:a=>{if(!ct(a,2,3))return eV;const q=rc(a[0]);if(!q)return eV;let r=ia(a,1);if(ie(r))return r;let c=1;if(a.length===3){c=ia(a,2);if(ie(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return eR;return gv(q[0]+c-1,q[1]+r-1)},
  MATCH:a=>{if(!ct(a,2,3))return eV;const v=ev(a[0]);if(ie(v))return v;if(v===null)return eA;const q=rc(a[1]);if(!q)return eV;let t=1;if(a.length===3){t=ia(a,2);if(ie(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return eA;const k=lk(v,cells(q),t);return k<0?eA:k+1},
  CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cells(q):[ev(n)]){const t=T(v);if(ie(t))return t;s+=t}}return s},
  LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
  LEN:a=>{if(!ct(a,1,1))return eV;const t=T(ev(a[0]));return ie(t)?t:t.length},
  DATE:a=>{if(!ct(a,3,3))return eV;const p=[];for(let k=0;k<3;k++){const x=ia(a,k);if(ie(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return eN;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:eN},
  YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
 };
 function bin(o,a,b){
  if(o==='&'){const s=T(a);if(ie(s))return s;const t=T(b);return ie(t)?t:s+t}
  if('=<>'.includes(o[0])){if(ie(a))return a;if(ie(b))return b;const c=ord(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
  const x=N(a);if(ie(x))return x;const y=N(b);if(ie(y))return y;
  if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);
  if(o==='/')return y===0?eD:fin(x/y);
  const p=Math.pow(x,y);return x===0?(y>0?0:y===0?eN:eD):isNaN(p)?eN:fin(p);
 }
 function ev(n){
  const k=n[0];
  if(k==='l')return n[1];
  if(k==='g')return n[1]-n[3]||n[2]-n[4]?eV:gv(n[1],n[2]);
  if(k==='m')return eM;
  if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);if(ie(x))return x;return n[1]==='%'?x/100:-x||0}
  if(k==='f'){const f=F[n[1]];return f?f(n.slice(2)):eM}
  return bin(n[1],ev(n[2]),ev(n[3]));
 }
 const fmt=v=>ie(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':String(v);
 return Q.map(x=>x.f+'\t'+fmt(gv(x.c,x.r))+'\n').join('');
}
for(const id of G(I).sort())K(O+'/'+id,{recursive:true}),J(O+'/'+id+'/values.txt',W(H(I+'/'+id+'/workbook.txt','utf8')));
