import { useState, useEffect, useMemo } from "react";
// ═══ THEMES ═══
const CL={bg:"#FAFBFD",bgAlt:"#F2F4F8",white:"#FFF",navy:"#0F1B3D",accent:"#2563EB",accentDim:"#DBEAFE",emerald:"#059669",emeraldLight:"#34D399",emeraldDim:"#D1FAE5",coral:"#E11D48",coralDim:"#FFE4E6",text:"#1A1A2E",textMuted:"#6B7280",textDim:"#9CA3AF",border:"#E5E7EB",borderLight:"#F3F4F6",shadow:"0 1px 3px rgba(15,27,61,.08),0 8px 32px rgba(15,27,61,.06)",shadowLg:"0 4px 12px rgba(15,27,61,.1),0 24px 64px rgba(15,27,61,.08)"};
const D={bg:"#060B14",surface:"#0D1424",surfaceAlt:"#131C2E",border:"#1B2640",borderLight:"#263354",accent:"#4F8EF7",accentLight:"#7AADFF",accentDim:"#1A2F5A",success:"#22C67D",successDim:"#0B3D2A",warning:"#F5A623",warningDim:"#4A3210",danger:"#F04848",dangerDim:"#3D1414",purple:"#9B6DFF",purpleDim:"#2A1B4E",teal:"#2DD4BF",text:"#E8EDF5",textMuted:"#8A99B4",textDim:"#556480",white:"#FFF"};
// ═══ DATA ═══
const SERVICES=[{id:"dc",name:"Dry Clean",icon:"✦",price:8.99},{id:"laundry",name:"Wash & Fold",icon:"◎",price:3.99},{id:"press",name:"Press Only",icon:"▣",price:4.99},{id:"shirt",name:"Shirt Laundry",icon:"◈",price:3.49},{id:"stain",name:"Stain Treat",icon:"◇",price:5.99},{id:"alter",name:"Alterations",icon:"✂",price:14.99},{id:"rush",name:"Rush",icon:"⚡",price:7.99},{id:"wedding",name:"Wedding Dress",icon:"♢",price:199.99}];
const GARMENTS=["Dress Shirt","Blouse","Pants","Jeans","Suit","Jacket","Coat","Dress","Skirt","Sweater","Comforter","Blanket","Curtains","Uniform"];
const STAGES=[{id:"received",label:"Received",color:D.accent},{id:"tagged",label:"Tagged",color:"#8B5CF6"},{id:"cleaning",label:"Cleaning",color:D.warning},{id:"pressing",label:"Pressing",color:"#F97316"},{id:"qc",label:"QC",color:"#EC4899"},{id:"ready",label:"Ready",color:D.success},{id:"picked_up",label:"Picked Up",color:D.textDim}];
const uid=()=>Math.random().toString(36).substr(2,9);
const fmtD=(iso)=>new Date(iso).toLocaleDateString("en-US",{month:"short",day:"numeric"});
const toDay=(d)=>d.toISOString().slice(0,10);
const PP=10;
const DCBOS=[{id:"d1",name:"Premier Cleaners"},{id:"d2",name:"SparkleWash Co."},{id:"d3",name:"Crystal Clear DC"},{id:"d4",name:"Metro Fresh"}];
const LOCS=[{id:"VA01",did:"d1",name:"Arlington Main"},{id:"VA02",did:"d1",name:"Fairfax Plaza"},{id:"VA03",did:"d1",name:"Tysons Corner"},{id:"MD01",did:"d2",name:"Bethesda"},{id:"MD02",did:"d2",name:"Silver Spring"},{id:"DC01",did:"d3",name:"Georgetown"},{id:"VA04",did:"d4",name:"Reston"}];
const FN=["Sarah","Mike","Priya","Tom","Olivia","Carlos","Nadia","Liam","Zoe","Amir"];
const LN=["Chen","O'Brien","Sharma","Wright","Foster","Reyes","Abbas","Murphy","Singh","Park"];
const CUSTS=DCBOS.flatMap((d,di)=>Array.from({length:8},(_,i)=>({id:uid(),did:d.id,fn:FN[i%10],ln:LN[(i+di)%10],phone:`(${Math.floor(Math.random()*900)+100}) ${Math.floor(Math.random()*900)+100}-${Math.floor(Math.random()*9000)+1000}`,spent:0,orders:0,pts:Math.floor(Math.random()*400),sms:true})));
function genOrders(){const o=[];const now=new Date();const s=new Date(now);s.setDate(s.getDate()-60);for(let d=new Date(s);d<=now;d.setDate(d.getDate()+1)){const ds=toDay(d);const we=d.getDay()===0||d.getDay()===6;LOCS.forEach(loc=>{const cc=CUSTS.filter(c=>c.did===loc.did);const n=we?Math.floor(Math.random()*10)+6:Math.floor(Math.random()*16)+10;for(let i=0;i<Math.min(n,30);i++){const cu=cc[Math.floor(Math.random()*cc.length)];const items=Array.from({length:Math.floor(Math.random()*4)+1},()=>({svc:SERVICES[Math.floor(Math.random()*SERVICES.length)],gar:GARMENTS[Math.floor(Math.random()*GARMENTS.length)]}));const tot=items.reduce((s,x)=>s+x.svc.price,0);const cr=new Date(d);cr.setHours(8+Math.floor(Math.random()*10),Math.floor(Math.random()*60));const da=Math.floor((now-cr)/864e5);let si=da>7?6:da>5?(Math.random()>.3?6:5):da>3?Math.floor(Math.random()*3)+3:da>1?Math.floor(Math.random()*4)+1:Math.floor(Math.random()*3);o.push({id:uid(),num:`${loc.id}-${ds.replace(/-/g,"")}-${String(i+1).padStart(3,"0")}`,cust:cu,lid:loc.id,did:loc.did,items,tot,stage:STAGES[Math.min(si,6)].id,at:cr.toISOString(),paid:si>=5||Math.random()>.3,notes:Math.random()>.92?"Handle with care":""});}});};CUSTS.forEach(c=>{const co=o.filter(x=>x.cust.id===c.id);c.spent=co.reduce((s,x)=>s+x.tot,0);c.orders=co.length;});return o;}
const INIT_ORDERS=genOrders();const todayStr=toDay(new Date());
const PLANS=[{id:"starter",name:"Starter",sub:"1 Location",price:99,disc:49,locs:1,feats:["1 Location","Up to 6 Employees","Full POS","CRM & Loyalty","SMS Notifications","Reports","Email Support"]},{id:"pro",name:"Professional",sub:"Up to 3 Locations",price:199,disc:99,locs:3,popular:true,feats:["Up to 3 Locations","6 Emp/Location","Multi-Loc Dashboard","Analytics","Promotions","Co-Admin Roles","Priority Support"]},{id:"enterprise",name:"Enterprise",sub:"Up to 5 Locations",price:299,disc:149,locs:5,feats:["Up to 5 Locations","6 Emp/Location","Custom Workflows","Delivery Mgmt","Incident Tracking","Dedicated Manager","Phone Support"]}];
const MF=[{icon:"◉",t:"Lightning-Fast POS",d:"Order intake in seconds with garment selection, photos, and SMS."},{icon:"⟳",t:"Order Pipeline",d:"Customizable stages with real-time tracking and drill-down."},{icon:"◎",t:"Customer CRM",d:"Full profiles with history, loyalty, and preferences."},{icon:"◫",t:"Multi-Location Dashboard",d:"Aggregate view across all locations with date filters."},{icon:"⚙",t:"Role-Based Access",d:"Super Admin, Admin, Co-Admin, Location Admin, Employee."},{icon:"▤",t:"Reports & Analytics",d:"Revenue by service, location, employee. Clickable stats."},{icon:"✦",t:"Promotions & Loyalty",d:"Promo codes, discounts, tiered loyalty programs."},{icon:"⚡",t:"Pickup & Delivery",d:"Reminders, customer portal, delivery tracking."}];
const TESTI=[{n:"James W.",r:"Premier, 3 locs",q:"Pickup reminders cut unclaimed orders by 40%."},{n:"Maria G.",r:"SparkleWash, 2 locs",q:"Multi-location dashboard saves me 10+ hours/week."},{n:"David K.",r:"Crystal Clear DC",q:"Staff learned POS in 30 minutes."},{n:"Emily B.",r:"Metro Fresh",q:"At $49/mo, Starter pays for itself in a week."}];
const DEMO_EMAIL="ted@customer.com";const DEMO_PASS="Customers7Rule";
const LOGIN_ROLES=[{id:"customer",label:"Customer",desc:"View orders & track status",icon:"○",color:CL.accent},{id:"admin",label:"Admin (Single)",desc:"Manage one location",icon:"◆",color:"#9B6DFF"},{id:"multi_admin",label:"Admin (Multi-Store)",desc:"Manage multiple locations",icon:"◆◆",color:"#7C3AED"},{id:"super_admin",label:"Super Admin",desc:"Platform owner, all DCBOs",icon:"⬡",color:CL.coral}];
// ═══ DARK UI PRIMITIVES ═══
const DBadge=({children,color=D.accent})=>(<span style={{display:"inline-flex",padding:"2px 9px",borderRadius:20,fontSize:10,fontWeight:700,background:color+"1A",color,border:`1px solid ${color}33`,textTransform:"uppercase"}}>{children}</span>);
const DCard=({children,sx={},onClick})=>(<div onClick={onClick} style={{background:D.surface,border:`1px solid ${D.border}`,borderRadius:12,padding:16,cursor:onClick?"pointer":"default",...sx}}>{children}</div>);
const DInp=({label,value,onChange,placeholder,type="text",sx={}})=>(<div style={{marginBottom:12,...sx}}>{label&&<label style={{display:"block",fontSize:10,fontWeight:700,color:D.textDim,marginBottom:3,letterSpacing:.8,textTransform:"uppercase"}}>{label}</label>}<input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{width:"100%",padding:"10px 12px",background:D.bg,border:`1px solid ${D.border}`,borderRadius:8,color:D.text,fontSize:13,fontFamily:"inherit",outline:"none",boxSizing:"border-box"}} onFocus={e=>{e.target.style.borderColor=D.accent;}} onBlur={e=>{e.target.style.borderColor=D.border;}}/></div>);
const DBtn=({children,v="primary",onClick,disabled,full,sx={}})=>{const vr={primary:{bg:D.accent,c:D.white},success:{bg:D.success,c:D.white},ghost:{bg:"transparent",c:D.textMuted,border:`1px solid ${D.border}`},outline:{bg:"transparent",c:D.accent,border:`1px solid ${D.accent}44`}}[v];return(<button onClick={onClick} disabled={disabled} style={{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:6,padding:"9px 16px",fontSize:12,fontWeight:600,fontFamily:"inherit",background:vr.bg,color:vr.c,border:vr.border||"none",borderRadius:8,cursor:disabled?"default":"pointer",opacity:disabled?.4:1,width:full?"100%":"auto",...sx}}>{children}</button>);};
const DStat=({label,value,sub,color=D.accent,icon,onClick})=>(<DCard onClick={onClick} sx={{flex:"1 1 150px",minWidth:125,border:`1px solid ${onClick?color+"33":D.border}`}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}><div><div style={{fontSize:9,color:D.textDim,textTransform:"uppercase",letterSpacing:.8,marginBottom:4,fontWeight:700}}>{label}</div><div style={{fontSize:21,fontWeight:800,color:D.text,lineHeight:1}}>{value}</div>{sub&&<div style={{fontSize:10,color:D.textMuted,marginTop:3}}>{sub}</div>}</div>{icon&&<div style={{width:32,height:32,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",background:color+"15",color,fontSize:13}}>{icon}</div>}</div>{onClick&&<div style={{fontSize:8,color,marginTop:4,fontWeight:600}}>View ›</div>}</DCard>);
const DModal=({open,onClose,title,children,wide})=>{if(!open)return null;return(<div style={{position:"fixed",inset:0,zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,.75)",backdropFilter:"blur(6px)",padding:16}} onClick={onClose}><div onClick={e=>e.stopPropagation()} style={{background:D.surface,border:`1px solid ${D.border}`,borderRadius:16,width:"100%",maxWidth:wide?720:500,maxHeight:"90vh",overflow:"auto"}}><div style={{padding:"14px 20px",borderBottom:`1px solid ${D.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,background:D.surface,zIndex:2,borderRadius:"16px 16px 0 0"}}><h3 style={{margin:0,fontSize:15,fontWeight:700,color:D.text}}>{title}</h3><button onClick={onClose} style={{background:"none",border:"none",color:D.textDim,fontSize:18,cursor:"pointer"}}>✕</button></div><div style={{padding:20}}>{children}</div></div></div>);};
const Pager=({total,pg,setPg})=>{const pages=Math.ceil(total/PP);if(pages<=1)return null;return(<div style={{display:"flex",alignItems:"center",gap:6,marginTop:10,justifyContent:"center"}}><button onClick={()=>setPg(Math.max(0,pg-1))} disabled={pg===0} style={{padding:"3px 10px",borderRadius:6,border:"none",background:D.surfaceAlt,color:pg===0?D.textDim:D.text,cursor:pg===0?"default":"pointer",fontFamily:"inherit",fontSize:11}}>Prev</button><span style={{fontSize:11,color:D.textMuted}}>Page {pg+1}/{pages}</span><button onClick={()=>setPg(Math.min(pages-1,pg+1))} disabled={pg>=pages-1} style={{padding:"3px 10px",borderRadius:6,border:"none",background:D.surfaceAlt,color:pg>=pages-1?D.textDim:D.text,cursor:pg>=pages-1?"default":"pointer",fontFamily:"inherit",fontSize:11}}>Next</button><span style={{fontSize:10,color:D.textDim}}>({total})</span></div>);};
// ═══ MARKETING (compact) ═══
const MNav=({onLogin,onSignup})=>{const[sc,setSc]=useState(false);useEffect(()=>{const h=()=>setSc(window.scrollY>40);window.addEventListener("scroll",h);return()=>window.removeEventListener("scroll",h);},[]);return(<nav style={{position:"fixed",top:0,left:0,right:0,zIndex:999,padding:"0 24px",height:64,background:sc?"rgba(255,255,255,.95)":"transparent",backdropFilter:sc?"blur(12px)":"none",borderBottom:sc?`1px solid ${CL.border}`:"none",transition:"all .3s"}}><div style={{maxWidth:1100,margin:"0 auto",height:"100%",display:"flex",alignItems:"center",justifyContent:"space-between"}}><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:36,height:36,borderRadius:10,background:`linear-gradient(135deg,${CL.accent},#7C3AED)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#fff"}}>CS</div><span style={{fontSize:18,fontWeight:800,color:CL.navy}}>CleanSuite</span></div><div style={{display:"flex",alignItems:"center",gap:6}}>{["Features","Pricing","Testimonials"].map(s=>(<a key={s} href={`#${s.toLowerCase()}`} style={{padding:"6px 12px",fontSize:13,fontWeight:500,color:CL.textMuted,textDecoration:"none"}}>{s}</a>))}<button onClick={onLogin} style={{padding:"7px 14px",fontSize:12,fontWeight:600,color:CL.accent,background:"transparent",border:`1px solid ${CL.accent}33`,borderRadius:8,cursor:"pointer",fontFamily:"inherit",marginLeft:6}}>Log In</button><button onClick={onSignup} style={{padding:"7px 16px",fontSize:12,fontWeight:700,color:CL.white,background:CL.accent,border:"none",borderRadius:8,cursor:"pointer",fontFamily:"inherit"}}>Free Trial</button></div></div></nav>);};
const MHero=({onSignup})=>(<section style={{padding:"130px 24px 70px",background:`linear-gradient(170deg,${CL.bg},${CL.accentDim} 50%,${CL.bg})`}}><div style={{maxWidth:1100,margin:"0 auto",textAlign:"center"}}><div style={{display:"inline-block",padding:"6px 16px",borderRadius:20,background:CL.emeraldDim,color:CL.emerald,fontSize:12,fontWeight:700,marginBottom:20}}>🎉 50% OFF ALL PLANS FOR THE FIRST YEAR</div><h1 style={{margin:0,fontSize:48,fontWeight:900,lineHeight:1.1,color:CL.navy,maxWidth:700,marginLeft:"auto",marginRight:"auto"}}>The modern platform for dry cleaning businesses</h1><p style={{margin:"18px auto 0",fontSize:17,lineHeight:1.6,color:CL.textMuted,maxWidth:540}}>POS, order tracking, CRM, dashboards, loyalty, and reporting.</p><div style={{marginTop:28,display:"flex",gap:12,justifyContent:"center"}}><button onClick={onSignup} style={{padding:"13px 30px",fontSize:15,fontWeight:700,color:CL.white,background:CL.accent,border:"none",borderRadius:10,cursor:"pointer",fontFamily:"inherit"}}>Start 30-Day Free Trial</button></div><div style={{marginTop:20,display:"flex",gap:20,justifyContent:"center",fontSize:13,color:CL.textDim}}><span>✓ 30-day trial</span><span>✓ No credit card</span><span>✓ 5 min setup</span></div></div></section>);
const MFeats=()=>(<section id="features" style={{padding:"70px 24px",background:CL.bg}}><div style={{maxWidth:1100,margin:"0 auto"}}><div style={{textAlign:"center",marginBottom:40}}><div style={{fontSize:12,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:CL.accent,marginBottom:8}}>Features</div><h2 style={{margin:0,fontSize:34,fontWeight:800,color:CL.navy}}>Everything your business needs</h2></div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:18}}>{MF.map(f=>(<div key={f.t} style={{padding:22,borderRadius:14,background:CL.white,border:`1px solid ${CL.border}`,boxShadow:CL.shadow}}><div style={{width:40,height:40,borderRadius:10,background:CL.accentDim,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,color:CL.accent,marginBottom:12}}>{f.icon}</div><h3 style={{margin:"0 0 6px",fontSize:15,fontWeight:700,color:CL.navy}}>{f.t}</h3><p style={{margin:0,fontSize:13,lineHeight:1.6,color:CL.textMuted}}>{f.d}</p></div>))}</div></div></section>);
const MPricing=({onSignup})=>(<section id="pricing" style={{padding:"70px 24px",background:CL.navy}}><div style={{maxWidth:1100,margin:"0 auto"}}><div style={{textAlign:"center",marginBottom:40}}><div style={{fontSize:12,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"#60A5FA",marginBottom:8}}>Pricing</div><h2 style={{margin:0,fontSize:34,fontWeight:800,color:CL.white}}>Simple, transparent pricing</h2></div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:18}}>{PLANS.map(p=>(<div key={p.id} style={{padding:26,borderRadius:16,background:p.popular?"linear-gradient(135deg,#1E3058,#2A3F6B)":"rgba(255,255,255,.06)",border:`1px solid ${p.popular?CL.accent:"rgba(255,255,255,.1)"}`,position:"relative"}}>{p.popular&&<div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",padding:"4px 14px",borderRadius:12,background:CL.accent,color:CL.white,fontSize:10,fontWeight:800,textTransform:"uppercase"}}>Most Popular</div>}<h3 style={{margin:"0 0 2px",fontSize:19,fontWeight:800,color:CL.white}}>{p.name}</h3><div style={{fontSize:12,color:"rgba(255,255,255,.4)",marginBottom:10}}>{p.sub}</div><div style={{marginBottom:4}}><span style={{fontSize:15,color:"rgba(255,255,255,.3)",textDecoration:"line-through"}}>${p.price}/mo</span><span style={{fontSize:10,color:CL.coral,marginLeft:8,fontWeight:700}}>50% OFF</span></div><div style={{display:"flex",alignItems:"baseline",gap:3,marginBottom:18}}><span style={{fontSize:40,fontWeight:900,color:CL.emeraldLight}}>${p.disc}</span><span style={{fontSize:13,color:"rgba(255,255,255,.4)"}}>/mo 1st yr</span></div><div style={{borderTop:"1px solid rgba(255,255,255,.1)",paddingTop:14}}>{p.feats.map(f=>(<div key={f} style={{display:"flex",gap:7,marginBottom:7}}><span style={{color:CL.emeraldLight,fontSize:11}}>✓</span><span style={{fontSize:12,color:"rgba(255,255,255,.65)"}}>{f}</span></div>))}</div><button onClick={()=>onSignup()} style={{marginTop:14,width:"100%",padding:"11px 0",borderRadius:10,border:"none",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",background:p.popular?CL.accent:"rgba(255,255,255,.1)",color:p.popular?CL.white:"rgba(255,255,255,.7)"}}>Start Free Trial</button></div>))}</div></div></section>);
const MTestis=()=>(<section id="testimonials" style={{padding:"70px 24px",background:CL.bg}}><div style={{maxWidth:1100,margin:"0 auto"}}><div style={{textAlign:"center",marginBottom:40}}><div style={{fontSize:12,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:CL.accent,marginBottom:8}}>Testimonials</div><h2 style={{margin:0,fontSize:34,fontWeight:800,color:CL.navy}}>Trusted by dry cleaning owners</h2></div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:18}}>{TESTI.map(t=>(<div key={t.n} style={{padding:22,borderRadius:14,background:CL.white,border:`1px solid ${CL.border}`,boxShadow:CL.shadow}}><div style={{fontSize:26,color:CL.accent,marginBottom:6}}>"</div><p style={{margin:"0 0 14px",fontSize:13,lineHeight:1.7,color:CL.text,fontStyle:"italic"}}>{t.q}</p><div style={{borderTop:`1px solid ${CL.borderLight}`,paddingTop:10}}><div style={{fontSize:13,fontWeight:700,color:CL.navy}}>{t.n}</div><div style={{fontSize:11,color:CL.textMuted}}>{t.r}</div></div></div>))}</div></div></section>);
const MFoot=({onSignup})=>(<section style={{padding:"50px 24px 30px",background:CL.navy,color:"rgba(255,255,255,.5)"}}><div style={{maxWidth:1100,margin:"0 auto",textAlign:"center"}}><button onClick={onSignup} style={{padding:"10px 24px",borderRadius:10,border:"none",background:CL.accent,color:CL.white,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Get Started</button><div style={{marginTop:30,fontSize:11}}>© 2025 CleanSuite.</div></div></section>);

// ═══ ADMIN APP (full functionality per role) ═══
const getMyOrders=(role,orders)=>{
  if(role==="super_admin") return orders;
  if(role==="multi_admin") return orders.filter(o=>o.did==="d1"); // Premier 3 locs
  if(role==="admin") return orders.filter(o=>o.lid==="VA01"); // Arlington single
  return orders.filter(o=>o.did==="d1").slice(0,40); // customer
};
const getMyLocs=(role)=>{
  if(role==="super_admin") return LOCS;
  if(role==="multi_admin") return LOCS.filter(l=>l.did==="d1");
  if(role==="admin") return LOCS.filter(l=>l.id==="VA01");
  return [];
};
const getMyCustomers=(role)=>{
  if(role==="super_admin") return CUSTS;
  if(role==="multi_admin"||role==="admin") return CUSTS.filter(c=>c.did==="d1");
  return [];
};
const NAV_ITEMS=(role)=>{
  if(role==="customer") return [{id:"dashboard",icon:"◫",label:"My Orders"}];
  const b=[{id:"dashboard",icon:"◫",label:"Dashboard"},{id:"pos",icon:"◉",label:"New Order"},{id:"orders",icon:"☰",label:"Orders"},{id:"customers",icon:"◎",label:"Customers"}];
  if(role!=="employee") b.push({id:"settings",icon:"⚙",label:"Settings"});
  return b;
};

// ── Top Bar: Logo goes to marketing, Home goes to dashboard ──
const TopBar=({role,page,setPage,onLogout,onGoMarketing})=>{
  const r=LOGIN_ROLES.find(x=>x.id===role);
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 20px",background:D.surface,borderBottom:`1px solid ${D.border}`,position:"sticky",top:0,zIndex:200}}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        {/* Logo: always goes to marketing */}
        <div onClick={onGoMarketing} style={{width:36,height:36,borderRadius:10,background:`linear-gradient(135deg,${D.accent},${D.purple})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:"#fff",cursor:"pointer",flexShrink:0}} title="Go to CleanSuite home page">CS</div>
        {/* Home button: goes to role dashboard */}
        <button onClick={()=>setPage("dashboard")} style={{display:"flex",alignItems:"center",gap:5,padding:"5px 12px",borderRadius:8,border:page==="dashboard"?`1px solid ${D.accent}44`:`1px solid ${D.border}`,background:page==="dashboard"?D.accentDim:"transparent",color:page==="dashboard"?D.accentLight:D.textMuted,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}} title="Go to your dashboard home">
          <span style={{fontSize:14}}>◫</span> Home
        </button>
        <div style={{width:1,height:24,background:D.border}}/>
        <div style={{display:"flex",alignItems:"center",gap:5}}>
          <div style={{width:22,height:22,borderRadius:6,background:r?.color+"22",display:"flex",alignItems:"center",justifyContent:"center",color:r?.color,fontSize:9,fontWeight:800}}>{r?.icon}</div>
          <span style={{fontSize:11,color:r?.color,fontWeight:700}}>{r?.label}</span>
        </div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:11,color:D.textDim}}>ted@customer.com</span>
        <button onClick={onLogout} style={{padding:"5px 12px",borderRadius:7,border:`1px solid ${D.border}`,background:"transparent",color:D.textMuted,fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Sign Out</button>
      </div>
    </div>
  );
};

// ── Sidebar ──
const Sidebar=({role,page,setPage,collapsed,setCollapsed})=>{
  const nav=NAV_ITEMS(role);
  return (
    <aside style={{width:collapsed?52:180,background:D.surface,borderRight:`1px solid ${D.border}`,display:"flex",flexDirection:"column",transition:"width .2s",flexShrink:0}}>
      <nav style={{flex:1,padding:"8px 4px"}}>
        {nav.map(item=>(
          <button key={item.id} onClick={()=>setPage(item.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:8,padding:collapsed?"9px 0":"8px 10px",justifyContent:collapsed?"center":"flex-start",background:page===item.id?D.accentDim:"transparent",border:"none",borderRadius:7,cursor:"pointer",color:page===item.id?D.accentLight:D.textMuted,fontSize:11,fontWeight:page===item.id?700:400,fontFamily:"inherit",marginBottom:1}}>
            <span style={{fontSize:14,width:16,textAlign:"center"}}>{item.icon}</span>{!collapsed&&item.label}
          </button>
        ))}
      </nav>
      <button onClick={()=>setCollapsed(!collapsed)} style={{padding:8,background:"none",border:"none",borderTop:`1px solid ${D.border}`,color:D.textDim,cursor:"pointer",fontSize:11}}>{collapsed?"→":"←"}</button>
    </aside>
  );
};

// ── Dashboard views ──
const DashView=({role,orders})=>{
  const myO=getMyOrders(role,orders);const locs=getMyLocs(role);
  const todayO=myO.filter(o=>o.at.slice(0,10)===todayStr);
  const rev=myO.filter(o=>o.paid).reduce((s,o)=>s+o.tot,0);
  const inP=myO.filter(o=>!["picked_up","ready"].includes(o.stage)).length;
  const rdy=myO.filter(o=>o.stage==="ready").length;
  const garm=myO.filter(o=>o.stage!=="picked_up").reduce((s,o)=>s+o.items.length,0);
  const custs=getMyCustomers(role);
  const isSA=role==="super_admin";const isMulti=role==="multi_admin";
  const title=isSA?"Platform Overview":isMulti?DCBOS[0].name+" Dashboard":role==="admin"?LOCS[0].name+" Dashboard":"My Orders";
  const[pg,setPg]=useState(0);
  const recent=myO.sort((a,b)=>b.at.localeCompare(a.at));
  const paged=recent.slice(pg*PP,(pg+1)*PP);
  return (
    <div>
      <h2 style={{margin:"0 0 4px",fontSize:20,fontWeight:800,color:D.text}}>{title}</h2>
      {isSA&&<p style={{margin:"0 0 16px",fontSize:11,color:D.textDim}}>{DCBOS.length} DCBOs · {LOCS.length} locations</p>}
      {isMulti&&<p style={{margin:"0 0 16px",fontSize:11,color:D.textDim}}>{locs.length} locations</p>}
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:18}}>
        {isSA&&<DStat label="DCBOs" value={DCBOS.length} icon="⬡" color={D.purple}/>}
        <DStat label="Orders Today" value={todayO.length} icon="◉" color={D.accent}/>
        {role!=="customer"&&<DStat label="Revenue" value={`$${rev.toFixed(0)}`} icon="$" color={D.success}/>}
        <DStat label="In Process" value={inP} icon="⟳" color={D.warning}/>
        <DStat label="Ready" value={rdy} icon="✓" color={D.success}/>
        {role!=="customer"&&<DStat label="Customers" value={custs.length} icon="◎" color={D.teal}/>}
        {role!=="customer"&&<DStat label="Garments" value={garm} icon="▤" color={D.accentLight}/>}
      </div>
      {(isSA||isMulti)&&locs.length>1&&(
        <DCard sx={{marginBottom:14}}>
          <h3 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:D.text}}>{isSA?"DCBO Breakdown":"Revenue by Location"}</h3>
          {isSA?DCBOS.map(d=>{const dO=myO.filter(o=>o.did===d.id);const dR=dO.filter(o=>o.paid).reduce((s,o)=>s+o.tot,0);return(
            <div key={d.id} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:`1px solid ${D.border}`}}>
              <div><div style={{fontSize:12,fontWeight:700,color:D.text}}>{d.name}</div><div style={{fontSize:10,color:D.textDim}}>{LOCS.filter(l=>l.did===d.id).length} loc · {dO.length} orders</div></div>
              <span style={{fontSize:13,fontWeight:700,color:D.success}}>${dR.toFixed(0)}</span>
            </div>);}):
          locs.map(loc=>{const r=myO.filter(o=>o.lid===loc.id&&o.paid).reduce((s,o)=>s+o.tot,0);const mx=Math.max(...locs.map(l=>myO.filter(o=>o.lid===l.id&&o.paid).reduce((s,o)=>s+o.tot,0)),1);return(
            <div key={loc.id} style={{marginBottom:8}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}><span style={{fontSize:11,color:D.textMuted}}>{loc.name}</span><span style={{fontSize:11,fontWeight:700,color:D.text}}>${r.toFixed(0)}</span></div>
              <div style={{height:5,background:D.bg,borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${(r/mx)*100}%`,background:`linear-gradient(90deg,${D.accent},${D.purple})`,borderRadius:3}}/></div>
            </div>);})}
        </DCard>
      )}
      <DCard>
        <h3 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:D.text}}>Recent Orders</h3>
        {paged.map(o=>{const st=STAGES.find(s=>s.id===o.stage);const loc=LOCS.find(l=>l.id===o.lid);return(
          <div key={o.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:`1px solid ${D.border}`}}>
            <div><div style={{fontSize:12,fontWeight:600,color:D.text}}>{o.cust.fn} {o.cust.ln}</div><div style={{fontSize:10,color:D.textDim}}>{loc?.name} · {fmtD(o.at)}</div></div>
            <div style={{textAlign:"right"}}><DBadge color={st?.color}>{st?.label}</DBadge><div style={{fontSize:11,fontWeight:700,color:D.text,marginTop:3}}>${o.tot.toFixed(2)}</div></div>
          </div>);})}
      </DCard>
      <Pager total={recent.length} pg={pg} setPg={setPg}/>
    </div>
  );
};

// ── Orders view ──
const OrdersView=({role,orders,onUpdate})=>{
  const[sf,setSf]=useState("all");const[search,setSearch]=useState("");const[pg,setPg]=useState(0);const[sel,setSel]=useState(null);
  const myO=useMemo(()=>getMyOrders(role,orders),[role,orders]);
  const fil=useMemo(()=>{let o=myO;if(sf!=="all")o=o.filter(x=>x.stage===sf);if(search)o=o.filter(x=>`${x.num} ${x.cust.fn} ${x.cust.ln}`.toLowerCase().includes(search.toLowerCase()));return o.sort((a,b)=>b.at.localeCompare(a.at));},[myO,sf,search]);
  const paged=fil.slice(pg*PP,(pg+1)*PP);
  useEffect(()=>{setPg(0);},[sf,search]);
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><h2 style={{margin:0,fontSize:20,fontWeight:800,color:D.text}}>Orders</h2><span style={{fontSize:11,color:D.textDim}}>{fil.length} results</span></div>
      <DInp value={search} onChange={setSearch} placeholder="Search order #, name..." sx={{marginBottom:8}}/>
      <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:12}}>
        <button onClick={()=>setSf("all")} style={{padding:"4px 11px",borderRadius:16,border:"none",fontSize:10,fontWeight:700,background:sf==="all"?D.accent:D.surfaceAlt,color:sf==="all"?"#fff":D.textDim,cursor:"pointer",fontFamily:"inherit"}}>All</button>
        {STAGES.map(ws=>(<button key={ws.id} onClick={()=>setSf(ws.id)} style={{padding:"4px 11px",borderRadius:16,border:"none",fontSize:10,fontWeight:700,background:sf===ws.id?ws.color+"33":D.surfaceAlt,color:sf===ws.id?ws.color:D.textDim,cursor:"pointer",fontFamily:"inherit"}}>{ws.label}</button>))}
      </div>
      <div style={{display:"grid",gap:4}}>
        {paged.map(o=>{const st=STAGES.find(s=>s.id===o.stage);const loc=LOCS.find(l=>l.id===o.lid);return(
          <DCard key={o.id} onClick={()=>setSel(o)} sx={{padding:11,cursor:"pointer"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:3,height:32,borderRadius:2,background:st.color,flexShrink:0}}/><div><div style={{fontSize:12,fontWeight:600,color:D.text}}>{o.cust.fn} {o.cust.ln}</div><div style={{fontSize:10,color:D.textDim}}>{o.items.length} items · {loc?.name} · {fmtD(o.at)}</div></div></div>
              <div style={{textAlign:"right"}}><DBadge color={st.color}>{st.label}</DBadge><div style={{fontSize:12,fontWeight:700,color:D.text,marginTop:3}}>${o.tot.toFixed(2)}</div></div>
            </div>
          </DCard>);})}
      </div>
      <Pager total={fil.length} pg={pg} setPg={setPg}/>
      <DModal open={!!sel} onClose={()=>setSel(null)} title={`Order ${sel?.num||""}`} wide>
        {sel&&(()=>{const o=sel;const ci=STAGES.findIndex(s=>s.id===o.stage);return(<div>
          <div style={{display:"flex",gap:3,marginBottom:14,flexWrap:"wrap"}}>{STAGES.map((ws,i)=>(<div key={ws.id} style={{flex:1,minWidth:45,padding:"5px 2px",borderRadius:6,textAlign:"center",background:i<=ci?ws.color+"33":D.bg,border:`1px solid ${i===ci?ws.color:D.border}`}}><div style={{fontSize:8,fontWeight:700,color:i<=ci?ws.color:D.textDim}}>{ws.label}</div></div>))}</div>
          <DCard sx={{marginBottom:12,background:D.bg}}>{o.items.map((it,i)=>(<div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:i<o.items.length-1?`1px solid ${D.border}`:"none"}}><span style={{fontSize:12,color:D.text}}>{it.gar} / {it.svc.name}</span><span style={{fontSize:12,color:D.success}}>${it.svc.price.toFixed(2)}</span></div>))}<div style={{display:"flex",justifyContent:"space-between",paddingTop:8,marginTop:6,borderTop:`1px solid ${D.borderLight}`}}><span style={{fontSize:13,fontWeight:800}}>Total</span><span style={{fontSize:15,fontWeight:800,color:D.success}}>${o.tot.toFixed(2)}</span></div></DCard>
          {ci<STAGES.length-1&&<DBtn v="success" onClick={()=>{onUpdate(o.id,STAGES[ci+1].id);setSel({...o,stage:STAGES[ci+1].id});}}>Advance to {STAGES[ci+1]?.label}</DBtn>}
        </div>);})()}
      </DModal>
    </div>
  );
};

// ── POS View ──
const POSView=({role,onCreateOrder})=>{
  const custs=getMyCustomers(role);
  const[step,setStep]=useState(0);const[search,setSearch]=useState("");const[selC,setSelC]=useState(null);
  const[items,setItems]=useState([]);const[selSvc,setSelSvc]=useState(null);const[pay,setPay]=useState("card");
  const fc=custs.filter(c=>`${c.fn} ${c.ln} ${c.phone}`.toLowerCase().includes(search.toLowerCase()));
  const total=items.reduce((s,i)=>s+i.svc.price,0);
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <h2 style={{margin:0,fontSize:20,fontWeight:800,color:D.text}}>New Order</h2>
        <div style={{display:"flex",gap:3}}>{["Customer","Items","Pay"].map((s,i)=>(<div key={i} onClick={()=>i<step&&setStep(i)} style={{padding:"4px 12px",borderRadius:16,background:step===i?D.accent:D.surfaceAlt,color:step===i?"#fff":D.textDim,fontSize:10,fontWeight:700,cursor:i<step?"pointer":"default"}}>{i+1}. {s}</div>))}</div>
      </div>
      {step===0&&(<div>
        <DInp value={search} onChange={setSearch} placeholder="Search name or phone..."/>
        <div style={{maxHeight:320,overflow:"auto",display:"grid",gap:4}}>{fc.slice(0,15).map(c=>(<DCard key={c.id} onClick={()=>{setSelC(c);setStep(1);}} sx={{padding:10,cursor:"pointer"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:30,height:30,borderRadius:"50%",background:D.accentDim,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:D.accentLight}}>{c.fn[0]}{c.ln[0]}</div><div><div style={{fontSize:12,fontWeight:600,color:D.text}}>{c.fn} {c.ln}</div><div style={{fontSize:10,color:D.textDim}}>{c.phone}</div></div></div><span style={{fontSize:10,color:D.success}}>{c.pts}pts</span></div></DCard>))}</div>
      </div>)}
      {step===1&&(<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <div>
          <div style={{fontSize:10,fontWeight:700,color:D.textDim,textTransform:"uppercase",marginBottom:6}}>Service</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:4}}>{SERVICES.map(s=>(<div key={s.id} onClick={()=>setSelSvc(s)} style={{padding:"8px 6px",borderRadius:7,cursor:"pointer",background:selSvc?.id===s.id?D.accentDim:D.surfaceAlt,border:`1px solid ${selSvc?.id===s.id?D.accent:D.border}`,textAlign:"center"}}><div style={{fontSize:14,marginBottom:1}}>{s.icon}</div><div style={{fontSize:9,fontWeight:700,color:D.text}}>{s.name}</div><div style={{fontSize:9,color:D.success}}>${s.price}</div></div>))}</div>
          <div style={{fontSize:10,fontWeight:700,color:D.textDim,textTransform:"uppercase",margin:"12px 0 6px"}}>Garment</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:3}}>{GARMENTS.map(g=>(<button key={g} onClick={()=>{if(selSvc)setItems([...items,{id:uid(),gar:g,svc:selSvc}]);}} disabled={!selSvc} style={{padding:"5px 10px",borderRadius:5,fontSize:10,background:D.surfaceAlt,border:`1px solid ${D.border}`,color:selSvc?D.text:D.textDim,cursor:selSvc?"pointer":"default",fontFamily:"inherit"}}>{g}</button>))}</div>
        </div>
        <div>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{fontSize:10,fontWeight:700,color:D.textDim,textTransform:"uppercase"}}>Cart ({items.length})</span><span style={{fontSize:15,fontWeight:800,color:D.text}}>${total.toFixed(2)}</span></div>
          {items.length===0&&<div style={{textAlign:"center",padding:30,color:D.textDim,fontSize:11}}>Select service then garment</div>}
          {items.map(i=>(<div key={i.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 8px",marginBottom:2,borderRadius:5,background:D.bg,border:`1px solid ${D.border}`}}><div><div style={{fontSize:11,fontWeight:600,color:D.text}}>{i.gar}</div><div style={{fontSize:9,color:D.textDim}}>{i.svc.name}</div></div><div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:11,color:D.success}}>${i.svc.price}</span><button onClick={()=>setItems(items.filter(x=>x.id!==i.id))} style={{background:D.dangerDim,border:"none",color:D.danger,borderRadius:4,width:18,height:18,cursor:"pointer",fontSize:9}}>✕</button></div></div>))}
          {items.length>0&&<DBtn full onClick={()=>setStep(2)} sx={{marginTop:8}}>Review & Pay</DBtn>}
        </div>
      </div>)}
      {step===2&&(<div style={{maxWidth:440}}>
        <DCard sx={{marginBottom:12}}><div style={{fontSize:10,color:D.textDim}}>CUSTOMER</div><div style={{fontSize:14,fontWeight:700,color:D.text}}>{selC?.fn} {selC?.ln}</div></DCard>
        <DCard sx={{marginBottom:12}}>{items.map(i=>(<div key={i.id} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:`1px solid ${D.border}`}}><span style={{fontSize:11,color:D.text}}>{i.gar}/{i.svc.name}</span><span style={{fontSize:11,color:D.success}}>${i.svc.price}</span></div>))}<div style={{display:"flex",justifyContent:"space-between",paddingTop:8,marginTop:6}}><span style={{fontSize:14,fontWeight:800}}>Total</span><span style={{fontSize:17,fontWeight:800,color:D.success}}>${total.toFixed(2)}</span></div></DCard>
        <div style={{marginBottom:12}}><div style={{fontSize:10,fontWeight:700,color:D.textDim,textTransform:"uppercase",marginBottom:5}}>Payment</div><div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{[{id:"card",l:"Card"},{id:"apple_pay",l:"Apple Pay"},{id:"cash",l:"Cash"},{id:"later",l:"At Pickup"}].map(p=>(<button key={p.id} onClick={()=>setPay(p.id)} style={{padding:"7px 12px",borderRadius:7,fontSize:10,fontWeight:600,background:pay===p.id?D.accentDim:D.surfaceAlt,border:`1px solid ${pay===p.id?D.accent:D.border}`,color:pay===p.id?D.accentLight:D.textMuted,cursor:"pointer",fontFamily:"inherit"}}>{p.l}</button>))}</div></div>
        <DBtn v="success" full onClick={()=>{onCreateOrder({cust:selC,items,tot:total,pay,role});setStep(0);setSelC(null);setItems([]);}}>Complete · ${total.toFixed(2)}</DBtn>
      </div>)}
    </div>
  );
};

// ── Customers View ──
const CustView=({role})=>{
  const custs=getMyCustomers(role);const[search,setSearch]=useState("");const[pg,setPg]=useState(0);const[sel,setSel]=useState(null);
  const fc=custs.filter(c=>`${c.fn} ${c.ln} ${c.phone}`.toLowerCase().includes(search.toLowerCase()));
  const paged=fc.slice(pg*PP,(pg+1)*PP);
  useEffect(()=>{setPg(0);},[search]);
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><h2 style={{margin:0,fontSize:20,fontWeight:800,color:D.text}}>Customers</h2><DBadge>{custs.length} total</DBadge></div>
      <DInp value={search} onChange={setSearch} placeholder="Search name, phone..." sx={{marginBottom:10}}/>
      <div style={{display:"grid",gap:4}}>{paged.map(c=>(<DCard key={c.id} onClick={()=>setSel(c)} sx={{padding:10,cursor:"pointer"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:"50%",background:D.purpleDim,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:D.purple}}>{c.fn[0]}{c.ln[0]}</div><div><div style={{fontSize:12,fontWeight:600,color:D.text}}>{c.fn} {c.ln}</div><div style={{fontSize:10,color:D.textDim}}>{c.phone}</div></div></div><div style={{textAlign:"right"}}><div style={{fontSize:12,fontWeight:700,color:D.success}}>${c.spent.toFixed(0)}</div><div style={{fontSize:10,color:D.textDim}}>{c.orders} orders</div></div></div></DCard>))}</div>
      <Pager total={fc.length} pg={pg} setPg={setPg}/>
      <DModal open={!!sel} onClose={()=>setSel(null)} title={sel?`${sel.fn} ${sel.ln}`:""}>
        {sel&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>{[["Phone",sel.phone],["Spent",`$${sel.spent.toFixed(0)}`],["Orders",sel.orders],["Loyalty",`${sel.pts} pts`],["SMS",sel.sms?"Yes":"No"]].map(([l,v])=>(<div key={l}><div style={{fontSize:10,color:D.textDim,textTransform:"uppercase"}}>{l}</div><div style={{fontSize:13,fontWeight:600,color:D.text}}>{v}</div></div>))}</div>}
      </DModal>
    </div>
  );
};

// ── Settings ──
const SettingsView=({role})=>{
  const isSA=role==="super_admin";const isAdmin=role==="admin"||role==="multi_admin";
  const sec=[...(isSA?[{t:"Tenants",d:"Manage DCBOs"},{t:"Billing",d:"Plans"},{t:"Diagnostics",d:"Health"},{t:"Super Admins",d:"2/5"}]:[]),...(isAdmin?[{t:"Company",d:"Profile"},{t:"Locations",d:"Manage"},{t:"Employees",d:"Up to 6/loc"},{t:"Pricing",d:"Catalog"},{t:"Workflow",d:"Stages"},{t:"Promos",d:"Loyalty"},{t:"Messaging",d:"Templates"}]:[])];
  return (<div><h2 style={{margin:"0 0 14px",fontSize:20,fontWeight:800,color:D.text}}>Settings</h2><div style={{display:"grid",gap:6}}>{sec.map(s=>(<DCard key={s.t} sx={{padding:12,cursor:"pointer"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><div style={{fontSize:12,fontWeight:700,color:D.text}}>{s.t}</div><div style={{fontSize:10,color:D.textDim}}>{s.d}</div></div><span style={{color:D.textDim}}>→</span></div></DCard>))}</div></div>);
};

// ═══ ADMIN APP SHELL ═══
const AdminApp=({role,onLogout,onGoMarketing})=>{
  const[page,setPage]=useState("dashboard");
  const[collapsed,setCollapsed]=useState(false);
  const[orders,setOrders]=useState(INIT_ORDERS);
  const[toast,setToast]=useState(null);
  const showToast=(m)=>{setToast(m);setTimeout(()=>setToast(null),3000);};
  const handleCreate=(data)=>{
    const loc=getMyLocs(role)[0]||LOCS[0];const now=new Date();
    const o={id:uid(),num:`${loc.id}-${toDay(now).replace(/-/g,"")}-${String(orders.length+1).padStart(5,"0")}`,cust:data.cust,lid:loc.id,did:loc.did,items:data.items,tot:data.tot,stage:"received",at:now.toISOString(),paid:data.pay!=="later",notes:""};
    setOrders([o,...orders]);showToast(`Order ${o.num} created`);setPage("orders");
  };
  const handleUpdate=(id,stage)=>{setOrders(orders.map(o=>o.id===id?{...o,stage}:o));showToast(`Updated to ${STAGES.find(s=>s.id===stage)?.label}`);};
  const isCustomer=role==="customer";
  return (
    <div style={{display:"flex",flexDirection:"column",height:"100vh",background:D.bg,fontFamily:"'Outfit',sans-serif",color:D.text,overflow:"hidden"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');*{box-sizing:border-box;margin:0}body{margin:0;background:${D.bg}}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:${D.border};border-radius:3px}@keyframes modalIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <TopBar role={role} page={page} setPage={setPage} onLogout={onLogout} onGoMarketing={onGoMarketing}/>
      <div style={{display:"flex",flex:1,overflow:"hidden"}}>
        {!isCustomer&&<Sidebar role={role} page={page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed}/>}
        <main style={{flex:1,overflow:"auto",padding:"20px 24px"}}>
          {page==="dashboard"&&<DashView role={role} orders={orders}/>}
          {page==="pos"&&!isCustomer&&<POSView role={role} onCreateOrder={handleCreate}/>}
          {page==="orders"&&!isCustomer&&<OrdersView role={role} orders={orders} onUpdate={handleUpdate}/>}
          {page==="customers"&&!isCustomer&&<CustView role={role}/>}
          {page==="settings"&&!isCustomer&&<SettingsView role={role}/>}
        </main>
      </div>
      {toast&&<div style={{position:"fixed",bottom:20,left:"50%",transform:"translateX(-50%)",background:D.success,color:"#fff",padding:"10px 22px",borderRadius:10,fontSize:12,fontWeight:700,zIndex:9999,boxShadow:"0 6px 20px rgba(0,0,0,.4)"}}>{toast}</div>}
    </div>
  );
};

// ═══ LOGIN MODAL ═══
const LoginModal=({open,onClose,onSuccess})=>{
  const[role,setRole]=useState(null);const[email,setEmail]=useState("");const[pass,setPass]=useState("");const[err,setErr]=useState("");
  const reset=()=>{setRole(null);setEmail("");setPass("");setErr("");};
  const tryLogin=()=>{if(!email||!pass){setErr("Enter email and password.");return;}if(email===DEMO_EMAIL&&pass===DEMO_PASS){setErr("");onSuccess(role);}else{setErr("Invalid. Use ted@customer.com / Customers7Rule");}};
  if(!open)return null;
  const inp={width:"100%",padding:"11px 14px",border:`1px solid ${CL.border}`,borderRadius:8,fontSize:14,fontFamily:"inherit",outline:"none",boxSizing:"border-box"};
  return(
    <div style={{position:"fixed",inset:0,zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(15,27,61,.6)",backdropFilter:"blur(8px)",padding:20}} onClick={()=>{reset();onClose();}}>
      <div onClick={e=>e.stopPropagation()} style={{background:CL.white,borderRadius:20,width:"100%",maxWidth:440,boxShadow:CL.shadowLg,overflow:"hidden",animation:"mSlideUp .3s ease"}}>
        <div style={{padding:"24px 28px 0",textAlign:"center"}}>
          <div style={{width:48,height:48,borderRadius:12,margin:"0 auto 12px",background:`linear-gradient(135deg,${CL.accent},#7C3AED)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:"#fff"}}>CS</div>
          <h2 style={{margin:"0 0 4px",fontSize:22,fontWeight:800,color:CL.navy}}>Welcome Back</h2>
          <p style={{margin:0,fontSize:13,color:CL.textDim}}>{role?"Enter your credentials":"Select your account type"}</p>
        </div>
        <div style={{padding:"20px 28px 28px"}}>
          {!role&&(<div>
            <div style={{fontSize:11,fontWeight:700,color:CL.textDim,textTransform:"uppercase",letterSpacing:.5,marginBottom:10}}>I am logging in as:</div>
            {LOGIN_ROLES.map(r=>(<div key={r.id} onClick={()=>setRole(r.id)} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",borderRadius:12,border:`1px solid ${CL.border}`,marginBottom:7,cursor:"pointer",background:CL.white,transition:"all .15s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=r.color;e.currentTarget.style.background=r.color+"08";}} onMouseLeave={e=>{e.currentTarget.style.borderColor=CL.border;e.currentTarget.style.background=CL.white;}}>
              <div style={{width:36,height:36,borderRadius:9,background:r.color+"15",display:"flex",alignItems:"center",justifyContent:"center",color:r.color,fontSize:12,fontWeight:800,flexShrink:0}}>{r.icon}</div>
              <div style={{flex:1}}><div style={{fontSize:13,fontWeight:700,color:CL.navy}}>{r.label}</div><div style={{fontSize:10,color:CL.textMuted,marginTop:1}}>{r.desc}</div></div>
              <div style={{color:CL.textDim,fontSize:13}}>›</div>
            </div>))}
          </div>)}
          {role&&(<div>
            <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",borderRadius:9,background:LOGIN_ROLES.find(r=>r.id===role)?.color+"0D",border:`1px solid ${LOGIN_ROLES.find(r=>r.id===role)?.color}22`,marginBottom:14}}>
              <div style={{width:24,height:24,borderRadius:6,background:LOGIN_ROLES.find(r=>r.id===role)?.color+"22",display:"flex",alignItems:"center",justifyContent:"center",color:LOGIN_ROLES.find(r=>r.id===role)?.color,fontSize:9,fontWeight:800}}>{LOGIN_ROLES.find(r=>r.id===role)?.icon}</div>
              <span style={{flex:1,fontSize:12,fontWeight:700,color:CL.navy}}>{LOGIN_ROLES.find(r=>r.id===role)?.label}</span>
              <button onClick={()=>{setRole(null);setErr("");}} style={{background:"none",border:"none",fontSize:11,color:CL.accent,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Change</button>
            </div>
            <div style={{marginBottom:12}}><label style={{display:"block",fontSize:10,fontWeight:700,color:CL.textDim,marginBottom:3,textTransform:"uppercase"}}>Email</label><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="ted@customer.com" style={inp}/></div>
            <div style={{marginBottom:12}}><label style={{display:"block",fontSize:10,fontWeight:700,color:CL.textDim,marginBottom:3,textTransform:"uppercase"}}>Password</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Customers7Rule" style={inp}/></div>
            {err&&<div style={{padding:"7px 12px",background:CL.coralDim,borderRadius:8,fontSize:12,color:CL.coral,marginBottom:10}}>{err}</div>}
            <button onClick={tryLogin} style={{width:"100%",padding:"12px 0",borderRadius:10,border:"none",background:CL.accent,color:CL.white,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Sign In</button>
            <div style={{marginTop:12,padding:"9px 12px",borderRadius:8,background:CL.bgAlt,border:`1px solid ${CL.border}`}}>
              <div style={{fontSize:10,fontWeight:700,color:CL.textDim}}>DEMO: ted@customer.com / Customers7Rule</div>
            </div>
          </div>)}
        </div>
      </div>
    </div>
  );
};

// ═══ SIGNUP (compact) ═══
const SignupWiz=({open,onClose})=>{
  const[step,setStep]=useState(0);const[lt,setLt]=useState(null);const[biz,setBiz]=useState({name:""});const[admin,setAdmin]=useState({email:"",password:""});const[plan,setPlan]=useState("pro");
  if(!open)return null;
  const F=({l,v,onChange,ph,type="text"})=>(<div style={{marginBottom:12}}><label style={{display:"block",fontSize:10,fontWeight:700,color:CL.textDim,marginBottom:3,textTransform:"uppercase"}}>{l}</label><input type={type} value={v} onChange={e=>onChange(e.target.value)} placeholder={ph} style={{width:"100%",padding:"10px 12px",border:`1px solid ${CL.border}`,borderRadius:8,fontSize:13,fontFamily:"inherit",outline:"none",boxSizing:"border-box"}}/></div>);
  return(
    <div style={{position:"fixed",inset:0,zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(15,27,61,.6)",backdropFilter:"blur(8px)",padding:16}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:CL.white,borderRadius:20,width:"100%",maxWidth:460,maxHeight:"85vh",overflow:"auto",boxShadow:CL.shadowLg,animation:"mSlideUp .3s ease"}}>
        <div style={{padding:"16px 22px",borderBottom:`1px solid ${CL.border}`,display:"flex",justifyContent:"space-between",position:"sticky",top:0,background:CL.white,zIndex:2,borderRadius:"20px 20px 0 0"}}><div><div style={{fontSize:14,fontWeight:800,color:CL.navy}}>{["Type","Business","Account","Plan","Confirm"][step]}</div><div style={{fontSize:10,color:CL.textDim}}>Step {step+1}/5</div></div><button onClick={onClose} style={{background:"none",border:"none",fontSize:18,color:CL.textDim,cursor:"pointer"}}>✕</button></div>
        <div style={{height:3,background:CL.borderLight}}><div style={{height:"100%",width:`${((step+1)/5)*100}%`,background:CL.accent,transition:"width .3s"}}/></div>
        <div style={{padding:22}}>
          {step===0&&(<div>{[{id:"single",t:"Single Location",i:"🏪"},{id:"multi",t:"Multiple (2-5)",i:"🏢"}].map(o=>(<div key={o.id} onClick={()=>setLt(o.id)} style={{display:"flex",alignItems:"center",gap:12,padding:14,borderRadius:12,border:`2px solid ${lt===o.id?CL.accent:CL.border}`,marginBottom:8,cursor:"pointer",background:lt===o.id?CL.accentDim:CL.white}}><span style={{fontSize:22}}>{o.i}</span><span style={{fontSize:14,fontWeight:700,color:CL.navy}}>{o.t}</span></div>))}<button onClick={()=>{if(lt)setStep(1);}} disabled={!lt} style={{marginTop:10,width:"100%",padding:"11px 0",borderRadius:10,border:"none",background:lt?CL.accent:CL.border,color:lt?CL.white:CL.textDim,fontSize:13,fontWeight:700,cursor:lt?"pointer":"default",fontFamily:"inherit"}}>Continue</button></div>)}
          {step===1&&(<div><F l="Business Name" v={biz.name} onChange={v=>setBiz({name:v})} ph="Premier Cleaners"/><div style={{display:"flex",gap:8,marginTop:10}}><button onClick={()=>setStep(0)} style={{flex:1,padding:"11px 0",borderRadius:10,border:`1px solid ${CL.border}`,background:CL.white,color:CL.textMuted,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Back</button><button onClick={()=>{if(biz.name)setStep(2);}} disabled={!biz.name} style={{flex:2,padding:"11px 0",borderRadius:10,border:"none",background:biz.name?CL.accent:CL.border,color:biz.name?CL.white:CL.textDim,fontSize:13,fontWeight:700,cursor:biz.name?"pointer":"default",fontFamily:"inherit"}}>Continue</button></div></div>)}
          {step===2&&(<div><F l="Email" v={admin.email} onChange={v=>setAdmin({...admin,email:v})} ph="you@company.com"/><F l="Password" v={admin.password} onChange={v=>setAdmin({...admin,password:v})} ph="Min 8 chars" type="password"/><div style={{display:"flex",gap:8,marginTop:6}}><button onClick={()=>setStep(1)} style={{flex:1,padding:"11px 0",borderRadius:10,border:`1px solid ${CL.border}`,background:CL.white,color:CL.textMuted,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Back</button><button onClick={()=>{if(admin.email&&admin.password)setStep(3);}} disabled={!admin.email||!admin.password} style={{flex:2,padding:"11px 0",borderRadius:10,border:"none",background:admin.email&&admin.password?CL.accent:CL.border,color:admin.email&&admin.password?CL.white:CL.textDim,fontSize:13,fontWeight:700,cursor:admin.email&&admin.password?"pointer":"default",fontFamily:"inherit"}}>Continue</button></div></div>)}
          {step===3&&(<div>{PLANS.map(p=>{const sel=plan===p.id;return(<div key={p.id} onClick={()=>setPlan(p.id)} style={{display:"flex",justifyContent:"space-between",padding:12,borderRadius:10,border:`2px solid ${sel?CL.accent:CL.border}`,marginBottom:7,cursor:"pointer",background:sel?CL.accentDim:CL.white}}><div><div style={{fontSize:13,fontWeight:700,color:CL.navy}}>{p.name}</div><div style={{fontSize:10,color:CL.textMuted}}>{p.sub}</div></div><div style={{textAlign:"right"}}><div style={{fontSize:10,color:CL.textDim,textDecoration:"line-through"}}>${p.price}</div><div style={{fontSize:17,fontWeight:800,color:CL.emerald}}>${p.disc}/mo</div></div></div>);})}<div style={{display:"flex",gap:8,marginTop:10}}><button onClick={()=>setStep(2)} style={{flex:1,padding:"11px 0",borderRadius:10,border:`1px solid ${CL.border}`,background:CL.white,color:CL.textMuted,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Back</button><button onClick={()=>setStep(4)} style={{flex:2,padding:"11px 0",borderRadius:10,border:"none",background:CL.accent,color:CL.white,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Review</button></div></div>)}
          {step===4&&(<div><div style={{padding:14,borderRadius:10,background:CL.bgAlt,border:`1px solid ${CL.border}`,marginBottom:12}}>{[["Business",biz.name],["Type",lt==="single"?"Single":"Multi"],["Email",admin.email],["Plan",`${PLANS.find(p=>p.id===plan)?.name} $${PLANS.find(p=>p.id===plan)?.disc}/mo`],["Trial","30 days"]].map(([l,v])=>(<div key={l} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${CL.border}`}}><span style={{fontSize:11,color:CL.textDim}}>{l}</span><span style={{fontSize:11,fontWeight:600,color:CL.navy}}>{v}</span></div>))}</div><div style={{display:"flex",gap:8}}><button onClick={()=>setStep(3)} style={{flex:1,padding:"11px 0",borderRadius:10,border:`1px solid ${CL.border}`,background:CL.white,color:CL.textMuted,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>Back</button><button onClick={()=>{alert("Account created!");onClose();}} style={{flex:2,padding:"11px 0",borderRadius:10,border:"none",background:CL.emerald,color:CL.white,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Create Account</button></div></div>)}
        </div>
      </div>
    </div>
  );
};

// ═══ MAIN APP ═══
export default function App(){
  const[loggedIn,setLoggedIn]=useState(null);
  const[showLogin,setShowLogin]=useState(false);
  const[showSignup,setShowSignup]=useState(false);

  // Logged in: show admin app. Logo click returns to marketing.
  if(loggedIn){
    return (<AdminApp role={loggedIn} onLogout={()=>setLoggedIn(null)} onGoMarketing={()=>setLoggedIn(null)}/>);
  }

  // Marketing site
  return(
    <div style={{fontFamily:"'Libre Franklin',sans-serif",color:CL.text,background:CL.bg}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@300;400;500;600;700;800;900&display=swap');*{box-sizing:border-box;margin:0}body{margin:0}html{scroll-behavior:smooth}@keyframes mSlideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <MNav onLogin={()=>setShowLogin(true)} onSignup={()=>setShowSignup(true)}/>
      <MHero onSignup={()=>setShowSignup(true)}/>
      <MFeats/>
      <MPricing onSignup={()=>setShowSignup(true)}/>
      <MTestis/>
      <MFoot onSignup={()=>setShowSignup(true)}/>
      <LoginModal open={showLogin} onClose={()=>setShowLogin(false)} onSuccess={(role)=>{setShowLogin(false);setLoggedIn(role);}}/>
      <SignupWiz open={showSignup} onClose={()=>setShowSignup(false)}/>
    </div>
  );
}
