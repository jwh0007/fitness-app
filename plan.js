// Program builder. Picks the best-ranked exercises that the chosen equipment allows.
const MUS={CHEST:'Chest',LATS:'Lats',UPPER_BACK:'Upper back',LOWER_BACK:'Lower back',FRONT_DELTS:'Front delts',SIDE_DELTS:'Side delts',REAR_DELTS:'Rear delts',BICEPS:'Biceps',TRICEPS:'Triceps',FOREARMS:'Forearms',ABS:'Abs',OBLIQUES:'Obliques',QUADRICEPS:'Quads',HAMSTRINGS:'Hamstrings',GLUTES:'Glutes',CALVES:'Calves',ADDUCTORS:'Inner thighs',ABDUCTORS:'Outer hips',HIP_FLEXORS:'Hip flexors'};
const EQ={'Free weights':{bar:'Barbell and plates',rack:'Squat rack',db:'Dumbbells',ez:'EZ curl bar',trap:'Trap bar',kb:'Kettlebells',land:'Landmine',med:'Medicine ball'},Benches:{bench:'Flat bench',adj:'Adjustable bench',decl:'Decline bench',preach:'Preacher bench',backext:'Back extension bench'},'Cables and bars':{cable:'Cable machine',pull:'Pull-up bar',dipbar:'Dip bars',rings:'Rings or suspension trainer',band:'Resistance bands',wheel:'Ab wheel'},Machines:{mchest:'Chest press',mpec:'Pec deck',mlat:'Lat pulldown',mrow:'Seated row',mtbar:'T-bar row',mshoulder:'Shoulder press',mpress:'Leg press',mext:'Leg extension',mhack:'Hack squat',mbelt:'Belt squat',mlcurl:'Lying leg curl',mscurl:'Seated leg curl',mcalf:'Standing calf raise',mscalf:'Seated calf raise',madd:'Inner thigh machine',mabd:'Outer hip machine',mcrunch:'Ab crunch',mrev:'Reverse hyper'}};
const EQALL=Object.assign({},...Object.values(EQ));
const PRESET={'Full gym':Object.keys(EQALL).filter(k=>!['rings','mbelt','mrev','land'].includes(k)),'Home: dumbbells and bench':['db','adj'],'Home: barbell and rack':['bar','rack','adj','db','pull'],'No equipment':[]};
for(const e of EX){if(/Lat Pulldown/.test(e[0]))e[2]=[['cable','mlat']];if(e[0]==='Seated Cable Row')e[2]=[['cable','mrow']]}
EX.push(['Dumbbell Romanian Deadlift',{...EX.find(e=>e[0]==='Romanian Deadlift')[1]},[['db']],'db',.35],['Dumbbell Hip Thrust',{...EX.find(e=>e[0]==='Hip Thrust')[1]},[['db'],['bench']],'db',.4]);
EVID.splice(EVID.findIndex(e=>e[1]==='Romanian Deadlift')+1,0,['HAMSTRINGS','Dumbbell Romanian Deadlift',evid0('Romanian Deadlift'),'B','','Same movement as the barbell version.']);
EVID.splice(EVID.findIndex(e=>e[1]==='Hip Thrust')+1,0,['GLUTES','Dumbbell Hip Thrust',evid0('Hip Thrust'),'B','glute','Same movement as the barbell version that was studied.']);
function evid0(n){return EVID.find(e=>e[1]===n)[2]}
const TIMED=new Set(['Plank','Side Plank',"Farmer's Walk"]);
const REHAB=new Set(['Band Pull-Apart','Cable External Rotation','Prone Y-Raise','Scapular Pull-Up','Terminal Knee Extension','Bird Dog','McGill Curl-Up','Banded Lateral Walk','Eccentric Wrist Extension','Poliquin Step-Up','Rack Pull','Stiff-Leg Rack Pull','Half Squat']);
const HARD=new Set(['Pull-Up','Chin-Up','Dip','Nordic Curl','Ab Wheel Rollout','Front Squat','Kneeling Quad Raise','Sissy Squat','Decline Sit-Up','Hanging Leg Raise','Good Morning',...EX.filter(e=>/^Ring /.test(e[0])&&e[0]!=='Ring Row').map(e=>e[0])]);
const BIG=new Set(['Barbell Bench Press','Barbell Squat','Barbell Row','Overhead Press','Deadlift']);
const DIRECT=new Set(['BICEPS','TRICEPS','SIDE_DELTS','REAR_DELTS','CALVES','ABS','FOREARMS']);
const LOWP=['FOREARMS','ABS','LOWER_BACK','CALVES','FRONT_DELTS','REAR_DELTS','GLUTES','SIDE_DELTS','BICEPS','TRICEPS'];
const WEEKLY={CHEST:14,LATS:14,UPPER_BACK:14,QUADRICEPS:14,HAMSTRINGS:14,GLUTES:14,SIDE_DELTS:10,REAR_DELTS:6,FRONT_DELTS:4,BICEPS:8,TRICEPS:8,CALVES:8,ABS:6,LOWER_BACK:4,FOREARMS:4};
const U1=['CHEST','UPPER_BACK','LATS','FRONT_DELTS','SIDE_DELTS','TRICEPS','BICEPS'],U2=['LATS','CHEST','UPPER_BACK','SIDE_DELTS','REAR_DELTS','BICEPS','TRICEPS'],L1=['QUADRICEPS','HAMSTRINGS','GLUTES','CALVES','ABS'],L2=['HAMSTRINGS','QUADRICEPS','GLUTES','CALVES','ABS'];
const FA=['QUADRICEPS','CHEST','UPPER_BACK','HAMSTRINGS','SIDE_DELTS','TRICEPS'],FB=['HAMSTRINGS','LATS','CHEST','QUADRICEPS','BICEPS','ABS'],FC=['QUADRICEPS','CHEST','LATS','GLUTES','REAR_DELTS','CALVES'],FD=['HAMSTRINGS','UPPER_BACK','CHEST','QUADRICEPS','SIDE_DELTS','BICEPS','TRICEPS'];
const P=['CHEST','FRONT_DELTS','SIDE_DELTS','TRICEPS'],Q=['LATS','UPPER_BACK','REAR_DELTS','BICEPS'];
const SPLITS={full:'Full body',ul:'Upper / lower',ppl:'Push / pull / legs'};
function dayPlan(split,n){
  if(n<=1)return[['Full Body',['QUADRICEPS','CHEST','UPPER_BACK','HAMSTRINGS','SIDE_DELTS','BICEPS','TRICEPS']]];
  const F=[['Full Body A',FA],['Full Body B',FB],['Full Body C',FC],['Full Body D',FD]];
  if(n===2)return split==='ul'?[['Upper',U1],['Lower',L1]]:[['Full Body A',['QUADRICEPS','CHEST','LATS','HAMSTRINGS','SIDE_DELTS','TRICEPS','ABS']],['Full Body B',['HAMSTRINGS','UPPER_BACK','CHEST','QUADRICEPS','GLUTES','BICEPS','REAR_DELTS']]];
  if(split==='full')return[...F,['Full Body E',FA],['Full Body F',FB]].slice(0,n);
  if(split==='ul')return({3:[['Upper A',U1],['Lower A',L1],['Full Body',FD]],4:[['Upper A',U1],['Lower A',L1],['Upper B',U2],['Lower B',L2]],5:[['Upper A',U1],['Lower A',L1],['Upper B',U2],['Lower B',L2],['Full Body',FD]],6:[['Upper A',U1],['Lower A',L1],['Upper B',U2],['Lower B',L2],['Upper C',U1],['Lower C',L1]]})[n];
  const x=[['Push A',P],['Pull A',Q],['Legs A',L1]];
  return({3:x,4:[...x,['Full Body',FD]],5:[...x,['Upper',U2],['Lower',L2]],6:[...x,['Push B',P],['Pull B',Q],['Legs B',L2]]})[n];
}
const hasGear=(e,set)=>e[2].every(g=>g.some(o=>set.has(o)||(set.has('adj')&&(o==='bench'||o==='incl'))));
const isCompound=e=>Object.values(e[1]).filter(v=>v>=.5).length>=2&&!/Curl|Raise|Fly|Extension|Pushdown|Crossover|Prayer|Kickback|Face Pull|Crusher/.test(e[0])||/Overhead Press|Shoulder Press/.test(e[0]);
const evid=(m,n)=>EVID.find(e=>e[0]===m&&e[1]===n);
function pattern(n){if(/Deadlift|Good Morning|Pull-Through|Rack Pull/.test(n))return'hinge';if(/Squat|Leg Press$|Lunge|Step-Up/.test(n))return'squat';if(/Thrust|Glute Bridge/.test(n))return'thrust';if(/Pull-Up|Chin-Up|Pulldown/.test(n))return'vpull';if(/Row/.test(n))return'row';if(/Incline .*(Press)/.test(n))return'incline';if(/Bench Press|Chest Press|Push-Up/.test(n))return'flat';if(/Dip$/.test(n))return'dip';return n}
function ranked(m,all,gear,avoid,opt={}){ // every usable exercise for a muscle, best first
  const order=EVID.filter(e=>e[0]===m).map(e=>e[1]),out=[];
  for(const e of all){if((e[1][m]||0)<1||!hasGear(e,gear)||avoid.has(e[0])||REHAB.has(e[0])||TIMED.has(e[0]))continue;
    const i=order.indexOf(e[0]);let s=i<0?40-(e[1][m]||0)*2+(isCompound(e)?0:1):i;if(opt.newbie&&HARD.has(e[0]))continue;if(e[0]==='Nordic Curl')s+=3;if(opt.strength&&BIG.has(e[0]))s-=6;out.push({e,s,part:(evid(m,e[0])||[])[2]||e[0]})}
  return out.sort((a,b)=>a.s-b.s);
}
function scheme(goal,comp){return goal==='strength'?(comp?[3,6,180]:[8,12,90]):comp?[6,10,150]:[10,15,75]}
const planMinutes=ex=>Math.round(ex.reduce((t,x)=>t+1.5+x.sets*(x.rest+40)/60,4));
function buildProgram(o){ // {split,days,goal,exp,weeks,mins,gear:Set,avoid:Set,lag:Set,all}
  const plan=dayPlan(o.split,o.days),freq={},credit={},used=new Set(),led={};
  for(const[,ms]of plan)for(const m of ms)freq[m]=(freq[m]||0)+1;
  const opt={newbie:o.exp==='new',strength:o.goal==='strength'},vol=(o.exp==='new'?.7:1)*(o.goal==='strength'?.8:1);
  const lagM=new Set([...o.lag].map(x=>x.startsWith('CHEST')?'CHEST':x)),focus=o.lag.has('CHEST_UP')?'upper':o.lag.has('CHEST_LOW')?'lower':null;
  const days=plan.map(([name,ms])=>{
    const ex=[],pats=new Set(),got={};
    for(const m of ms){
      let need=Math.min(10,WEEKLY[m]*vol*(lagM.has(m)?1.3:1)/freq[m])-(got[m]||0);
      if(DIRECT.has(m))need=Math.max(need,2);if(need<1.5)continue;
      let n=need>=(o.split==='full'?8:6)?2:1;if(lagM.has(m)&&need>3&&n<2)n=2;
      const pool=ranked(m,o.all,o.gear,o.avoid,opt).filter(c=>!ex.some(x=>x.n===c.e[0]));
      const pick=[],parts=new Set();led[m]=led[m]||new Set();
      while(pick.length<n&&pool.length){
        let best=null,low=1e9;
        for(const c of pool){let s=c.s;const p=pattern(c.e[0]);
          if(parts.has(c.part))s+=3.5;if(!pick.length&&led[m].has(c.part))s+=3;if(used.has(c.e[0]))s+=5;
          if(pats.has(p)&&['hinge','squat','incline','flat','thrust'].includes(p))s+=60;if((p==='hinge'&&pats.has('squat')||p==='squat'&&pats.has('hinge'))&&isCompound(c.e)&&m==='GLUTES')s+=4;
          if(m==='CHEST'&&focus&&!pick.length&&c.part===focus)s-=30;
          if(s<low){low=s;best=c}}
        if(pick.length&&low>=60)break;
        pool.splice(pool.indexOf(best),1);pick.push(best);parts.add(best.part);pats.add(pattern(best.e[0]));used.add(best.e[0]);
      }
      pick.forEach(c=>led[m].add(c.part));
      const tot=Math.max(2,Math.min(pick.length*5,Math.round(need)));
      pick.forEach((c,i)=>{const sets=Math.max(2,Math.min(5,Math.floor(tot/pick.length)+(i<tot%pick.length?1:0))),comp=isCompound(c.e),[lo,hi,rest]=scheme(o.goal,comp);
        ex.push({n:c.e[0],sets,lo,hi,rest,m,comp});for(const k in c.e[1])got[k]=(got[k]||0)+c.e[1][k]*sets});
    }
    ex.sort((a,b)=>b.comp-a.comp);
    for(let g=0;g<60&&planMinutes(ex)>o.mins&&ex.length>2;g++){ // trim to the time limit
      const big=ex.filter(x=>x.sets>3).pop();if(big){big.sets--;continue}
      const twice=ex.findLast(x=>ex.some(y=>y!==x&&y.m===x.m&&ex.indexOf(y)<ex.indexOf(x))&&!lagM.has(x.m));if(twice){ex.splice(ex.indexOf(twice),1);continue}
      const iso=ex.findLast(x=>x.sets>2&&!lagM.has(x.m));if(iso){iso.sets--;continue}
      const low=LOWP.map(m=>ex.findLast(e=>e.m===m&&!lagM.has(m))).find(Boolean)||ex[ex.length-1];ex.splice(ex.indexOf(low),1);
    }
    return{name,ex};
  });
  const missing=[...new Set(plan.flatMap(d=>d[1]))].filter(m=>!ranked(m,o.all,o.gear,o.avoid,opt).length);
  return{days,weeks:o.weeks,goal:o.goal,missing};
}
