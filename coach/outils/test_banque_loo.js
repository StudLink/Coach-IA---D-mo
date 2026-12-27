const fs=require("fs"),vm=require("vm");
const h=fs.readFileSync(__dirname+"/../../index.html","utf8");
const code=h.split('<script id="sl-banque">')[1].split("</script>")[0];
const data=JSON.parse(fs.readFileSync(__dirname+"/../banque_publique.json","utf8"));
const BLOC=process.argv[3]||"";if(BLOC)data.e=data.e.filter(e=>e.b===BLOC);const regles=JSON.parse(process.argv[2]||"{}");
// tirage reproductible : une formulation retirée par entrée (entrées ayant >=3 formulations), 2000 entrées
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const cand=data.e.map((e,i)=>i).filter(i=>data.e[i].q.length>=3);
const pick=[];while(pick.length<Math.min(600,cand.length)){const i=cand[Math.floor(rnd()*cand.length)];if(!pick.includes(i))pick.push(i);}
const held=pick.map(i=>{const e=data.e[i];const k=Math.floor(rnd()*e.q.length);return [i,e.q[k]]});
const heldSet=new Map(pick.map((i,n)=>[i,held[n][1]]));
const d2=JSON.parse(JSON.stringify(data));
d2.e.forEach((e,i)=>{if(heldSet.has(i))e.q=e.q.filter(x=>x!==heldSet.get(i));});
const ctx={window:{SL_BANQUE_DATA:d2,SL_BANQUE_REGLES:regles,addEventListener(){}},location:{protocol:"https:"},D:{coach:{}},localAnswer:()=>null,console,Math,Set,Map,String,Object,JSON};
vm.createContext(ctx);vm.runInContext(code,ctx);
const cherche=vm.runInContext("bqCherche",ctx);
let servi=0,juste=0,memeInt=0;
for(const [i,q] of held){const r=cherche(q,[]);if(r){servi++;if(r.e.i===data.e[i].i)juste++;else if(r.e.t===data.e[i].t)memeInt++;}}
console.log(JSON.stringify(regles),"| servies",servi,"/",held.length,"| bonne entrée",juste,"("+(servi?Math.round(100*juste/servi):0)+"%) | autre entrée même intention",memeInt);
let n=0;const raw={};data.e.forEach(e=>raw[e.i]=e);
for(const [i,q] of held){const r=cherche(q,[]);if(r&&r.e.i!==data.e[i].i&&n++<5){console.log("Q:",q.slice(0,90));console.log("  vrai :",data.e[i].i,data.e[i].q[0].slice(0,70),"|",data.e[i].r.slice(0,60));console.log("  trouvé:",r.e.i,r.e.q[0].slice(0,70),"|",r.e.r.slice(0,60),r.score.toFixed(2));}}
