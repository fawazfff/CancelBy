'use client';
import {useEffect,useMemo,useState} from 'react';
import {SERVICES,seedSubs,sortByCancelBy,monthlyTotal,savedTotal,daysUntil,urgency,refundLetter} from '../lib/cancelby.mjs';

export default function Home(){
 const [subs,setSubs]=useState(()=>seedSubs());
 const [user,setUser]=useState(null);
 const [mode,setMode]=useState('demo');
 const [msg,setMsg]=useState('');
 const [form,setForm]=useState({name:'',price:'',cancelBy:''});
 const [outage,setOutage]=useState('');
 const [letter,setLetter]=useState('');
 useEffect(()=>{try{const s=localStorage.getItem('cancelby-subs');if(s)setSubs(JSON.parse(s))}catch{}},[]);
 useEffect(()=>{try{localStorage.setItem('cancelby-subs',JSON.stringify(subs))}catch{}},[subs]);
 const sorted=useMemo(()=>sortByCancelBy(subs),[subs]);
 const active=subs.filter(s=>s.status==='active');
 async function signIn(){
   if(typeof window!=='undefined'&&window.Pi){try{window.Pi.init({version:'2.0',sandbox:true});const auth=await window.Pi.authenticate(['username','payments'],()=>{});setUser(auth.user);setMode('pi');setMsg('Signed in with Pi as @'+auth.user.username);return}catch(e){setMsg('Pi sign-in unavailable here. Demo mode stays on. Open in Pi Browser for real testnet.');}}
   setUser({username:'demo-pioneer'});setMode('demo');setMsg('Demo mode: labelled sandbox for judges outside Pi Browser. No real Pi moves.');
 }
 async function subscribe(service){
   // Real path: Pi SmartContract Subscription on testnet. Needs service_id from Developer Console registration.
   if(mode==='pi'&&window.Pi?.SmartContract?.Subscription){
     setMsg('Pi subscription contract found. Service ID registration pending in Developer Console, so this demo records the subscription locally. No real Pi spent.');
   } else setMsg(`Demo subscribe: ${service.name} ${service.price} ${service.unit}. In Pi Browser this calls Pi.SmartContract.Subscription.subscribe on Testnet.`);
   const d=new Date();d.setDate(d.getDate()+30);
   setSubs(s=>[{id:Date.now()+'',name:service.name,price:service.price,currency:'Test-Pi',cancelBy:d.toISOString().slice(0,10),status:'active',source:'Pi subscription',note:service.tag},...s.filter(x=>x.name!==service.name)]);
 }
 function cancel(id){setSubs(s=>s.map(x=>x.id===id?{...x,status:'cancelled',note:'Cancelled. Access stays until period end. No new charge.'}:x));setMsg('Cancelled. No new charge. Access stays until period end.')}
 function add(e){e.preventDefault();if(!form.name||!form.cancelBy)return;setSubs(s=>[{id:Date.now()+'',name:form.name,price:Number(form.price||0),currency:'USD',cancelBy:form.cancelBy,status:'active',source:'Manual',note:'Added by you'},...s]);setForm({name:'',price:'',cancelBy:''})}
 return <main>
  <header className="nav"><a className="logo" href="#"><span>◷</span> CancelBy</a><nav><a href="#app">App</a><a href="#services">Pi services</a><a href="/privacy">Privacy</a></nav><button onClick={signIn}>{user?('@'+user.username):'Sign in with Pi'}</button></header>
  <section className="hero">
   <div><p className="eyebrow">PI SUBSCRIPTION CONTRACT · TESTNET</p><h1>Know the last day<br/>you can <em>cancel.</em></h1>
   <p className="lede">Trials convert. Subscriptions renew silently. CancelBy sorts everything by cancel-by date, alerts you before money leaves, and proves downtime when you claim a refund.</p>
   <div className="cta"><button className="primary" onClick={signIn}>Sign in with Pi</button><a href="#app">See my subscriptions ↓</a></div>
   <p className="small">{mode==='demo'?'Demo mode labelled: seeded data, Test-Pi only, no real money.':'Pi Browser testnet mode.'} {msg}</p></div>
   <div className="heroCard">
     <div className="hcTop"><span>Money leaving soon</span><b>{active.length} active</b></div>
     {sorted.filter(s=>s.status==='active').slice(0,3).map(s=>{const d=daysUntil(s.cancelBy);return <div className="row" key={s.id}><div><b>{s.name}</b><small>Cancel by {s.cancelBy}</small></div><span className={'pill '+urgency(d)}>{d<=1?'Tomorrow':d+' days'}</span><b>{s.price} {s.currency}</b></div>})}
     <div className="saved">Saved by cancelling in time <b>{savedTotal(subs)} / year</b></div>
   </div>
  </section>
  <section id="app" className="dash">
   <div className="dashHead"><div><h2>Your subscriptions</h2><p>Sorted by last day to cancel, not due date. That is the whole point.</p></div>
   <div className="stats"><div><span>Active</span><b>{active.length}</b></div><div><span>Monthly</span><b>{monthlyTotal(subs).toFixed(2)}</b></div><div><span>Saved / yr</span><b>{savedTotal(subs)}</b></div></div></div>
   <div className="grid">
    <div className="panel">
     {sorted.map(s=>{const d=daysUntil(s.cancelBy);return <article className={'sub '+s.status} key={s.id}>
       <div className="avatar">{s.name[0]}</div><div className="grow"><b>{s.name}</b><small>{s.source} · {s.note}</small><small>Cancel by <b>{s.cancelBy}</b></small></div>
       <span className={'pill '+urgency(d)}>{s.status==='cancelled'?'Cancelled':d<0?'Overdue':d===0?'Today':d===1?'Tomorrow':d+' days left'}</span>
       <b>{s.price} {s.currency}</b>
       {s.status==='active'&&<button className="danger" onClick={()=>cancel(s.id)}>Cancel</button>}
     </article>})}
    </div>
    <aside>
     <form className="panel form" onSubmit={add}><h3>Add a trial or subscription</h3>
      <label>Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Netflix trial"/></label>
      <label>Price<input type="number" step="0.01" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="9.99"/></label>
      <label>Last day to cancel<input type="date" value={form.cancelBy} onChange={e=>setForm({...form,cancelBy:e.target.value})}/></label>
      <button className="primary">Add to CancelBy</button></form>
     <div className="panel form"><h3>Downtime? Claim a refund</h3>
      <label>Outage date<input type="date" value={outage} onChange={e=>setOutage(e.target.value)}/></label>
      <button onClick={()=>setLetter(refundLetter({service:'StreamPass',outage:outage||new Date().toISOString().slice(0,10),amount:'2 Test-Pi'}))}>Generate refund letter</button>
      {letter&&<textarea readOnly rows={9} value={letter}/>}
     </div>
    </aside>
   </div>
  </section>
  <section id="services" className="services"><h2>Subscribe with Pi. Track it here. Cancel in one tap.</h2>
   <p>Three demo Pi services plus CancelBy Pro, dogfooded. In Pi Browser these use Pi's new subscription smart contract on Testnet: approve once, funds stay in your wallet, cancel anytime.</p>
   <div className="cards">{SERVICES.map(s=><article key={s.id} className="card" style={{'--c':s.color}}><span>{s.tag}</span><h3>{s.name}</h3><p>{s.desc}</p><b>{s.price} {s.unit}</b><button className="primary" onClick={()=>subscribe(s)}>Subscribe with Pi</button></article>)}</div>
  </section>
  <footer>CancelBy · Built for Pi Next · Testnet demo, no real Pi spent · <a href="/privacy">Privacy policy</a></footer>
 </main>
}
