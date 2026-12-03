import{mkdirSync as J,readdirSync as K,readFileSync as U,writeFileSync as Y}from'node:fs';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env;
const V={e:'#VALUE!'},NA={e:'#N/A'},RF={e:'#REF!'},NM={e:'#NUM!'},D0={e:'#DIV/0!'},NP={e:'#NAME?'},CI={e:'#CIRC!'};
const Q=v=>v&&typeof v=='object',EP=Date.UTC(1899,11,30),RX=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i;
let C={},FM={},ME={},RS=[];
const R=x=>typeof x=='number'?0:typeof x=='string'?1:2;
const FC=String.fromCharCode;
const rc=k=>[k.charCodeAt(0)-65,+k.slice(1)];
const nk=k=>k.replace(/\$/g,'').toUpperCase();
const rg=k=>{let[a,b]=nk(k).split(':'),A=rc(a),B=rc(b);return[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]};
const LX=/"(?:""|[^"])*"|\$?[A-Za-z]\$?\d+(?::\$?[A-Za-z]\$?\d+)?|[\d.]+|[A-Za-z]+|<=|>=|<>|[^\s]/g;
const OT=/^["\w$.]/;
function val(v){if(Q(v)&&v.R)throw V;if(Q(v)&&'s'in v)v=v.s;if(v&&v.e)throw v;return v}
function num(v){v=val(v);
if(typeof v=='string'){let s=v.trim();if(!RX.test(s))throw V;return parseFloat(s)/100**(s.at(-1)=='%')}
return v===undefined?0:+v}
function txt(v){v=val(v);
return v===undefined?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15))}
function bl(v){v=val(v);
if(v===undefined)return false;if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;
let s=v.toLowerCase();if(s!='true'&&s!='false')throw V;return s=='true'}
function cmp(a,b){a=val(a);b=val(b);
const bk=(x,y)=>x===undefined?(typeof y=='number'?0:typeof y=='string'?'':false):x;
a=bk(a,b);b=bk(b,a);
let r=R(a),q=R(b);if(r!=q)return r-q;
if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
function bin(o,a,b){if(o=='&')return txt(a)+txt(b);
if('=<>'.includes(o[0])){let c=cmp(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
let x=num(a),y=num(b),r;
if(o=='^'){if(x==0&&y==0)throw NM;if(x==0&&y<0)throw D0;r=x**y}
else if(o=='/'){if(y==0)throw D0;r=x/y}
else r=o=='+'?x+y:o=='-'?x-y:x*y;
if(!isFinite(r))throw NM;return r==0?0:r}
function pe(T,p){let o=[],s=[],ex=1;
const pr=x=>+'23344567'['&+-*/^u%'.indexOf(x[0])]||1;
while(p<T.length){let k=T[p],X=0;
if(k==','||k==')')break;
if(k=='('){let r=pe(T,p+1);o.push(...r[0]);p=r[1]+1;ex=0;continue}
if(/^[A-Za-z]/.test(k)&&T[p+1]=='('){let n=k.toUpperCase();p+=2;let a=[];
while(p<T.length&&T[p]!=')'){let r=pe(T,p);a.push(r[0]);p=r[1];if(T[p]==',')p++}
p++;o.push({F:n,A:a});ex=0;continue}
if(!OT.test(k)){let u=ex&&(k=='+'||k=='-'),op=u?'u'+k:k,q=pr(op);
while(s.length){let z=s[s.length-1],w=pr(z);if(w<q||w==q&&u)break;o.push(s.pop())}
s.push(op);X=k=='%'?0:1}
else{o.push(k);
if(k[0]!='"'&&k.includes(':')){let c=rg(k);for(let rr=c[1];rr<=c[3];rr++)for(let q=c[0];q<=c[2];q++)RS.push(FC(65+q)+rr)}
else if(/^\$?[A-Za-z]\$?\d+$/.test(k))RS.push(nk(k))}
p++;ex=X}
while(s.length)o.push(s.pop());
return[o,p]}
function mk([a,b,c,d]){let v=[];for(let r=b;r<=d;r++)for(let q=a;q<=c;q++)v.push(cell(FC(65+q)+r));return{R:v,w:c-a+1,h:d-b+1}}
function cell(k){if(k in ME)return ME[k];let x=C[k];
if(x===undefined)return ME[k]=undefined;
if(x.f!==undefined){if(C[k].cy)return ME[k]=CI;try{return ME[k]=val(ev(C[k].rp))}catch(e){return ME[k]=e.e?e:V}}
return ME[k]=x}
function ev(r){let st=[];
for(let k of r){if(k.F){st.push(call(k));continue}
if(k=='%'){st.push(num(st.pop())/100);continue}
if(k=='u-'){st.push(-num(st.pop())||0);continue}
if(k=='u+'){st.push(val(st.pop()));continue}
if(OT.test(k)){st.push(k[0]=='"'?k.slice(1,-1).replace(/""/g,'"'):k.includes(':')?mk(rg(k)):/^\$?[A-Za-z]\$?\d+$/.test(k)?{s:cell(nk(k))}:/^\d|^\./.test(k)?parseFloat(k):({TRUE:true,FALSE:false})[k.toUpperCase()]??NP);continue}
let b=st.pop(),a=st.pop();st.push(bin(k,a,b))}
return st[0]}
function lk(v,L,ty){let b=-1;
for(let i=0;i<L.length;i++){let c=L[i];if(c===undefined||c&&c.e||typeof c!=typeof v)continue;
let d=cmp(c,v);if(!ty){if(!d)return i}else if(ty>0?d>0:d<0)break;else b=i}
return b}
function ag(F,A){let s=0,n=0,mn=1/0,mx=-1/0,o='';
const ac=x=>{s+=x;n++;mn=x<mn?x:mn;mx=x>mx?x:mx};
const it=(c,w)=>{if(F=='CONCAT'){o+=txt(c);return}
if(w){if(F=='COUNT'){try{num(c);n++}catch(e){}return}
ac(num(c));return}
if(c&&c.e){if(F=='COUNT')return;throw c}
if(typeof c=='number'){if(F=='COUNT')n++;else ac(c)}};
for(let a of A){let v=ev(a),q=v?.R||(Q(v)&&'s'in v?[v.s]:null);(q||[v]).forEach(c=>it(c,!q))}
if(F=='CONCAT')return o;if(F=='COUNT')return n;
if(F=='AVERAGE'&&!n)throw D0;
let r=F=='SUM'?s:F=='AVERAGE'?s/n:F=='MIN'?n?mn:0:n?mx:0;
if(!isFinite(r))throw NM;return r||0}
function call(k){let F=k.F,A=k.A,L=A.length;
const g=i=>ev(A[i]),N=i=>Math.trunc(num(g(i))),T=i=>txt(g(i)),B=i=>bl(g(i));
const tb=i=>{let t=g(i);if(!(Q(t)&&(t.R||'s'in t)))throw V;return t.R?[t.R,t.w,t.h]:[[t.s],1,1]};
const vt=()=>{let v=val(g(0));if(v==null)throw NA;let[q,w,h]=tb(1);return[v,q,w,h]};
if(F=='IF'){if(L<2||L>3)throw V;return B(0)?g(1):A[2]?g(2):false}
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(F)){if(!L)throw V;return ag(F,A)}
if(F[0]=='L'||F=='RIGHT'){if(F=='LEN'){if(L!=1)throw V;return T(0).length}
if(L<1||L>2)throw V;let x=T(0),n=A[1]?N(1):1;if(n<0)throw V;return F=='LEFT'?x.slice(0,n):x.slice(n?-n:1/0)}
if(F=='DATE'){if(L!=3)throw V;let s=(Date.UTC(N(0),N(1)-1,N(2))-EP)/864e5;if(s<61||s>2958465)throw NM;return s}
if(F=='YEAR'||F=='MONTH'||F=='DAY'){if(L!=1)throw V;let s=N(0);if(s<61||s>2958465)throw NM;let D=new Date(EP+s*864e5);return{YEAR:D.getUTCFullYear(),MONTH:D.getUTCMonth()+1,DAY:D.getUTCDate()}[F]}
if(F=='VLOOKUP'){if(L<3||L>4)throw V;let[v,q,w]=vt(),c=N(2),ap=A[3]?B(3):true;
if(c<1)throw V;if(c>w)throw RF;let ix=lk(v,q.filter((_,i)=>!(i%w)),ap?1:0);if(ix<0)throw NA;return q[ix*w+c-1]}
if(F=='INDEX'){if(L<2||L>3)throw V;let[q,w,h]=tb(0),r,c;
r=N(1);c=L==2?1:N(2);if(L==2&&h==1&&w>1)c=r,r=1;
if(r<1||c<1)throw V;if(r>h||c>w)throw RF;return q[(r-1)*w+c-1]}
if(F=='MATCH'){if(L<2||L>3)throw V;let[v,q,w,h]=vt(),ty=A[2]?N(2):1;
if(h>1&&w>1)throw NA;
let ix=lk(v,q,ty);if(ix<0)throw NA;return ix+1}
throw NP}
const vs=(k,t,s)=>{for(let m of FM[k]||[])if(m==t||!s.has(m)&&s.add(m)&&vs(m,t,s))return 1;return 0};
for(let id of K(I)){C={};FM={};ME={};
let wb=U(I+'/'+id+'/workbook.txt','utf8'),ord=[];
for(let ln of wb.trim().split('\n')){let[r,ct]=ln.split('\t');
if(ct[0]=='='){C[r]={f:ct.slice(1)};ord.push(r)}
else C[r]=ct[0]=="'"?ct.slice(1):({TRUE:true,FALSE:false})[ct]??(RX.test(ct)?+ct:ct)}
for(let r of ord){RS=[];let T=C[r].f.match(LX)||[];C[r].rp=pe(T,0)[0];FM[r]=RS}
for(let k in C)if(C[k].f)C[k].cy=vs(k,k,new Set([k]));
let o='';
for(let r of ord){let v=cell(r);o+=r+'\t'+(v===undefined?'0':v.e?v.e:typeof v=='number'?''+(v||0):typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}
J(O+'/'+id,{recursive:true});Y(O+'/'+id+'/values.txt',o)}
