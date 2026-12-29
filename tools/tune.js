// node tune.js -> report on every level;  node tune.js tune -> choose layouts and crowds, write them into index.html
const fs=require('fs'),F=__dirname+'/../index.html',h=fs.readFileSync(F,'utf8');
const E=new Function(h.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]+';return{LEVELS,generate,levelAt,playout,solve,rngOf,movable,friendly}')();
const rate=(lv,noise,look,n)=>{const R=E.rngOf(9);let w=0;for(let i=0;i<n;i++)w+=E.playout(lv,R,noise,look).win;return w/n};
// "player" = average of a casual player and one who reads the pipe ahead
const player=(lv,n)=>(rate(lv,.2,0,n)+rate(lv,.12,10,n))/2;
const goalOf=i=>i<1?1:[.9,.75,.62,.52,.45,.4,.35][i-1]??Math.max(.04,.33-(i-7)*.02),tune=process.argv[2]==='tune',res=[];
const only=process.argv[3]?process.argv[3].split(',').map(Number):null,total=sp=>sp.n+sp.tun.reduce((a,b)=>a+b,0);
E.LEVELS.forEach((sp,i)=>{
  const goal=goalOf(i);let lv,seed=sp.seed,t0=Date.now();
  if(tune&&(!only||only.includes(i+1))){
    let b=1e9;delete sp.crowd;
    for(let s=1;s<=24;s++){const l=E.generate(sp,s);if(l.tunnels.length<sp.tun.length)continue;
      const f=E.movable(l,new Set()).length+(total(sp)-l.buses.length)*1.2;if(f<b){b=f;lv=l;seed=s}}
    const R=E.rngOf(i+77),N=24;let cur=player(lv,N),soft=1;
    // move whole same-colour groups around; early on, accept any crowd that shortens how far careless players get
    const depth=l=>{const R=E.rngOf(4);let d=0;for(let k=0;k<30;k++)d+=E.playout(l,R,.2,k%2*10).moves.length;return d/30/l.buses.length};
    let dep=depth(lv);
    for(let k=0;k<900&&cur>goal+.03&&Date.now()-t0<22000;k++){
      const q=lv.queue.slice();let a=Math.floor(R()*q.length),e=a;while(e<q.length-1&&q[e+1]===q[a]&&e-a<7)e++;while(a>0&&q[a-1]===q[a]&&e-a<7)a--;
      const cut=q.splice(a,e-a+1);let at=Math.floor(R()*q.length);if(R()<.6){const same=[];q.forEach((c,j)=>c===cut[0]&&same.push(j));if(same.length)at=same[Math.floor(R()*same.length)]}
      q.splice(at,0,...cut);
      const old=lv.queue;lv.queue=q;const c=player(lv,N),d=depth(lv);
      if((c<cur||c===cur&&d<=dep)&&c>=goal-.12&&E.solve(lv,120)){cur=c;dep=d}else lv.queue=old;
    }
    sp.seed=seed;sp.crowd=lv.queue.join('');
  }else lv=E.levelAt(i);
  const sol=E.solve(lv,6000);
  console.log(`L${i+1} goal ${goal.toFixed(2)} player ${player(lv,150).toFixed(2)} casual ${rate(lv,.2,0,150).toFixed(2)} reader ${rate(lv,.12,10,150).toFixed(2)} buses ${lv.buses.length}/${total(sp)} free ${E.movable(lv,new Set()).length} riders ${lv.queue.length*4} ${sol?'winnable':'*** NO SOLUTION ***'}`);
  res.push(sp);
});
if(tune){let k=0;fs.writeFileSync(F,h.replace(/seed:\d+(,crowd:'\d*')?\}/g,()=>{const s=res[k++];return s.crowd?`seed:${s.seed},crowd:'${s.crowd}'}`:`seed:${s.seed}}`}))}
else if(process.argv[2]==='all')for(let n=0;n<54;n++)for(const td of[0,1])for(const add of[0,6]){const lv=E.levelAt(n);if(td)lv.queue=E.friendly(lv);lv.spec={...lv.spec,cap:lv.spec.cap+add};if(!E.solve(lv,6000))console.log('level',n+1,{td,add},'NO SOLUTION');else if(n<24&&n%6===5)console.log(' boosts',n+1,{td,add},'player',player(lv,100))}
