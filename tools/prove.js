const fs=require('fs');const E=new Function(fs.readFileSync(__dirname+'/../index.html','utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1]+';return{after,LEVELS,PER_MODE,trialLevel,LEVEL_COUNT,mixedLevel,levelAt,exact,playout,rngOf,vsLevel,friendly,ROWS,movable}')();
let bad=0,mx=0,mt=0;const run=(name,lv)=>{const t=Date.now(),o=E.exact(lv,null,2e6);mx=Math.max(mx,o.nodes);mt=Math.max(mt,Date.now()-t);if(o.win!==true){process.exitCode=1;bad++;console.log(name,o.win,o.nodes)}return o};
const layouts=new Set();
for(let n=0;n<E.LEVEL_COUNT;n++){
  const lv=E.levelAt(n),layout=JSON.stringify([lv.spec.shape,lv.buses,lv.queue]);
  if(layouts.has(layout)||!!lv.spec.mixed!==(n>=E.PER_MODE))throw Error('Duplicate layout or wrong mode '+n);
  layouts.add(layout);
  const o=run('level '+(n+1),lv);console.log('L'+(n+1),o.win,'positions searched',o.nodes)}
console.log('levels: bad',bad,'most positions',mx,'slowest ms',mt);bad=mx=mt=0;
for(let n=E.LEVEL_COUNT;n<E.LEVEL_COUNT+200;n++)run('remix '+(n+1),E.levelAt(n));console.log('200 remixes: bad',bad,'most',mx,'ms',mt);bad=mx=mt=0;
for(let n=0;n<E.LEVEL_COUNT;n++)for(const td of[0,1])for(const add of[0,6]){const lv=E.levelAt(n);if(td)lv.queue=E.friendly(lv);lv.spec={...lv.spec,cap:lv.spec.cap+add};run(`boost ${n+1} ${td} ${add}`,lv)}
console.log('boosted: bad',bad,'most',mx,'ms',mt);bad=mx=mt=0;
for(const mixed of [false,true])for(let i=0;i<300;i++)run('trial '+mixed+' '+i,E.trialLevel(i,mixed));
console.log('600 time trials: bad',bad,'most',mx,'ms',mt);bad=mx=mt=0;
for(let s=1;s<=1500;s++)run('versus '+s,E.vsLevel(s));console.log('1500 versus boards: bad',bad,'most',mx,'ms',mt);
// positions part-way through careless play: how fast is a certain answer?
const R=E.rngOf(3);let yes=0,no=0,unk=0,T=[];
for(let n=3;n<E.LEVEL_COUNT;n++)for(let k=0;k<12;k++){const lv=E.levelAt(n),pl=E.playout(lv,R,.3,0);const cut=Math.max(1,pl.moves.length-Math.floor(R()*6));
 const park=[],loop=Array(9).fill(0);let q=0,size=0;const settle=()=>{for(let g=1;g;){g=0;for(const p of park)if(p.n&&loop[p.c]){const t=Math.min(p.n,loop[p.c]);p.n-=t;loop[p.c]-=t;size-=t;g=1}for(let i=park.length;i--;)if(!park[i].n)park.splice(i,1);while(size<lv.spec.cap&&q<lv.queue.length){loop[lv.queue[q++]]++;size++;g=1}}};
 settle();const ids=pl.moves.slice(0,cut);for(const i of ids){park.push({c:lv.buses[i].color,n:E.ROWS(lv.buses[i])});settle()}
 const t=Date.now(),o=E.exact(lv,{gone:new Set(ids),park,loop,queue:lv.queue.slice(q),spots:4});T.push(Date.now()-t);o.win===true?yes++:o.win===false?no++:unk++}
T.sort((a,b)=>a-b);console.log('mid-game: winnable',yes,'proved lost',no,'undecided',unk,'ms median',T[T.length>>1],'95%',T[T.length*.95|0],'max',T.at(-1));
// cross-check exact() against plain brute force (no memory, no ordering) on small boards, wins and losses alike
{const G=new Function(fs.readFileSync(__dirname+'/../index.html','utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1]+';return{generate,exact,after,movable}')();let w=0,l=0,diff=0;const R=E.rngOf(8);
for(let s=1;s<=1500;s++){const lv=G.generate({shape:'oval',cap:3+s%4,spots:2,cols:4,n:5,tun:s%2?[2]:[],diag:1,open:2,clump:1,mix:0,seed:0},s);for(let i=lv.queue.length-1;i;i--){const j=Math.floor(R()*(i+1));[lv.queue[i],lv.queue[j]]=[lv.queue[j],lv.queue[i]]}
 const brute=m=>{const a=G.after(lv,m,2);if(m.length===lv.buses.length)return !a.park.length;if(a.park.length>=2)return false;return G.movable(lv,a.gone).some(i=>brute([...m,i]))};
 const a=brute([]),b=G.exact(lv).win;a?w++:l++;if(a!==b)diff++}
if(diff)process.exitCode=1;console.log('brute force agrees:',w,'winnable',l,'impossible, disagreements',diff)}

// Independently replay winning routes against the four marked ground bays.
function checkTrips(lv){
  const moves=[];
  for(const id of E.exact(lv).moves){
    const state=E.after(lv,moves,4),type=lv.buses[id].color%3;
    const occupied=state.park.filter(p=>p.c%3===type).length;
    if(occupied>=(type===0?2:1)||!E.movable(lv,state.gone).includes(id))throw Error('Illegal departure '+id);
    moves.push(id);
  }
  const end=E.after(lv,moves,4);
  if(end.gone.size!==lv.buses.length||end.park.length||end.queue.length||end.loop.some(Boolean))throw Error('Unfinished trip');
}
for(let i=E.PER_MODE;i<E.LEVEL_COUNT;i++)checkTrips(E.levelAt(i));
for(let i=0;i<100;i++)checkTrips(E.mixedLevel(i,true));
console.log('Mixed routes and dedicated bays verified');
