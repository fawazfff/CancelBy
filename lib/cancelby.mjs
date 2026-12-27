export const SERVICES=[
 {id:'streampass',name:'StreamPass',price:2,unit:'Test-Pi/mo',tag:'Streaming membership',color:'#7c3aed',desc:'Movies and live shows inside Pi Browser.'},
 {id:'gympass',name:'GymPass',price:5,unit:'Test-Pi/mo',tag:'Fitness membership',color:'#0f766e',desc:'Classes and training plans, billed monthly.'},
 {id:'toolpro',name:'ToolPro',price:1,unit:'Test-Pi/mo',tag:'Creator tools',color:'#d97706',desc:'Editing tools for creators, cancel anytime.'},
 {id:'cancelby-pro',name:'CancelBy Pro',price:1,unit:'Test-Pi/mo',tag:'This app, dogfooded',color:'#14532d',desc:'Unlimited tracking, alerts and refund letters.'},
];
export function daysUntil(date,now=new Date()){const d=new Date(date);d.setHours(23,59,59,999);return Math.ceil((d-now)/86400000)}
export function urgency(days){return days<0?'overdue':days<=1?'red':days<=3?'amber':'green'}
export function sortByCancelBy(list){return [...list].sort((a,b)=>new Date(a.cancelBy)-new Date(b.cancelBy))}
export function monthlyTotal(list){return list.filter(x=>x.status==='active').reduce((s,x)=>s+Number(x.price||0),0)}
export function savedTotal(list){return list.filter(x=>x.status==='cancelled').reduce((s,x)=>s+Number(x.price||0)*12,0)}
export function refundLetter({service,outage,amount}){return `Hello ${service} support,\n\nI am claiming a refund of ${amount} for downtime on ${outage}. I could not use the service I paid for during this period. Please credit my account or refund the charge.\n\nEvidence logged in CancelBy with date and time.\n\nThank you.`}
export function seedSubs(now=new Date()){const d=n=>{const x=new Date(now);x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};return[
 {id:'s1',name:'StreamPass trial',price:2,currency:'Test-Pi',cancelBy:d(1),status:'active',source:'Pi subscription',note:'Free trial converts tomorrow'},
 {id:'s2',name:'GymPass',price:5,currency:'Test-Pi',cancelBy:d(6),status:'active',source:'Pi subscription',note:'Monthly membership'},
 {id:'s3',name:'Music app trial',price:9.99,currency:'USD',cancelBy:d(3),status:'active',source:'Manual',note:'Added by you'},
 {id:'s4',name:'ToolPro',price:1,currency:'Test-Pi',cancelBy:d(12),status:'active',source:'Pi subscription',note:'Creator tools'},
]}
