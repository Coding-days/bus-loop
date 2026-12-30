// node tools/difficulty.js bus 50  or  node tools/difficulty.js mixed 50
// Audit a single solver route without boosts. Each move starts after boarding settles.
const fs=require('fs');
const source=fs.readFileSync(__dirname+'/../index.html','utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const {PER_MODE,levelAt,exact,after,movable,hasBay}=new Function(source+';return {PER_MODE,levelAt,exact,after,movable,hasBay}')();
const [mode,number]=process.argv.slice(2),n=Number(number);
if(!['bus','mixed'].includes(mode)||!Number.isInteger(n)||n<1||n>PER_MODE)throw Error('Choose bus or mixed and a level from 1 to '+PER_MODE);
const lv=levelAt((mode==='mixed'?PER_MODE:0)+n-1),spots=lv.spec.spots;
const route=exact(lv),moves=[];
if(!route.win)throw Error('No verified solution');
let narrow=0,unknown=0;
for(const id of route.moves){
  const position=after(lv,moves,spots),park=position.park.map(p=>p.c);
  const choices=movable(lv,position.gone).filter(i=>hasBay(lv,spots,park,lv.buses[i].color));
  let wins=0,pending=0;
  for(const i of choices){
    const win=i===id||exact(lv,after(lv,[...moves,i],spots),10000).win;
    if(win===null)pending++;
    else if(win)wins++;
  }
  if(choices.length>1&&wins===1&&!pending)narrow++;
  unknown+=pending;
  console.log('Move',moves.length+1,'legal',choices.length,'winning',wins,'undecided',pending);
  moves.push(id);
}
console.log('Decisions with only one winning choice:',narrow,'| Unresolved alternatives:',unknown);
