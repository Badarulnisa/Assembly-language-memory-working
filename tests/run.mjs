import {JSDOM} from 'jsdom';import fs from 'fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const w=new JSDOM(html,{runScripts:'dangerously'}).window,C=w.COAL;
let bad=0;
const run=(n,keys,src)=>{const s=C.open(n,keys,src);const b=(v,z=1)=>{const a=s.DB+s.V[v].a;return z==1?s.M[a]:s.M[a]|s.M[a+1]<<8};return{...s,b}};
const eq=(name,got,want)=>{const ok=JSON.stringify(got)==JSON.stringify(want);if(!ok)bad++;console.log(ok?'PASS':'FAIL',name,ok?'':`got ${JSON.stringify(got)} want ${JSON.stringify(want)}`)};
const ok=(n,s)=>eq(n+' runs clean',[s.error,s.halted],['',true]);
const N=k=>Object.keys(C.SAMPLES).find(x=>x.startsWith(k));
let s;
s=run(N('Lab 7 Program 1'));ok('L7 P1',s);
s=run(N('Lab 7 Program 2'));ok('L7 P2',s);eq('L7 P2 AX',s.R.ax,15);
s=run(N('Lab 7: parameters'));ok('L7 P3',s);eq('L7 P3 AX',s.R.ax,15);eq('L7 P3 SP restored',s.R.sp,65534);
s=run(N('Lab 7: array'));ok('L7 P4',s);eq('L7 P4 AL',s.R.ax&255,15);
s=run(N('Lab 7: local'));ok('L7 P5',s);eq('L7 P5 SP restored',s.R.sp,65534);
s=run(N('Lab 7 Task 1'));ok('L7 T1',s);eq('L7 T1 array C',[0,1,2,3,4].map(i=>s.M[s.DB+s.V.c.a+i]),[11,22,33,44,55]);eq('L7 T1 SP',s.R.sp,65534);
const pal=w=>run(N('Lab 7 Task 2'),'',C.SAMPLES[N('Lab 7 Task 2')].replace("'racecar'","'"+w+"'").replace('wlen equ 7','wlen equ '+w.length));
for(const [w,v] of [['racecar',1],['hello',0],['noon',1],['a',1],['abca',0]]){s=pal(w);eq('L7 T2 '+w,[s.error,s.R.dx&255],['',v])}
s=run(N('Lab 9 Example'));eq('L9 Hello output',s.out,'Hello');
s=run(N('Lab 9: read'),'7');eq('L9 read digit n',[s.error,s.b('n')],['',7]);
s=run(N('Lab 9 Task 1'),'1A2F');eq('L9 T1 num',[s.error,s.b('num',2)],['',0x1A2F]);
s=run(N('Lab 9 Task 1'),'ffee');eq('L9 T1 lowercase',s.b('num',2),0xFFEE);
s=run(N('Lab 9 Task 2'));eq('L9 T2 prints BEEF',[s.error,s.out],['','BEEF']);
s=run(N('Lab 9 Task 3'),'12AB00FF');eq('L9 T3 sum',[s.error,s.out.split('Sum: ')[1]],['','13AA']);
s=run(N('Lab 9 Task 3'),'FFFF0001');eq('L9 T3 carry',s.out.split('Sum: ')[1],'10000');
s=run(N('Lab 9 Task 4'));ok('L9 T4',s);eq('L9 T4 add',s.b('rsum',2),17);eq('L9 T4 mul',s.b('rmul',2),60);eq('L9 T4 div',[s.b('qt'),s.b('rm')],[14,2]);eq('L9 T4 SP clean',s.R.sp,65534);
s=run(N('Lab 9: hook divide'));eq('L9 INT0 hook',[s.error,s.out],['','Divide by Zero Exception!']);
s=run(N('Lab 9: hook overflow'));eq('L9 INT4 hook',[s.error,s.out],['','Overflow flag is set']);
for(const k of Object.keys(C.SAMPLES))if(/^(Add|Sum|Swap|Print|Largest)/.test(k)){s=run(k);ok(k,s)}
console.log(bad?`\n${bad} FAILED`:'\nAll passed');process.exit(bad?1:0)
