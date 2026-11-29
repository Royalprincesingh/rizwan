'use client';
import {useState} from 'react';
import type {FormEvent} from 'react';
export default function AdminLogin({configured}:{configured:boolean}){
 const [password,setPassword]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError('');try{const res=await fetch('/api/admin/session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});const data=await res.json();if(!res.ok)throw Error(data.error||'Login failed');window.location.reload();}catch(err){setError(err instanceof Error?err.message:'Login failed');}finally{setBusy(false);}}
 return <section className="section"><form className="mp-admin-panel-card" style={{maxWidth:440,margin:'0 auto'}} onSubmit={submit}><h1>Admin Sign In</h1><p>Hotel Riwaaz Inn management</p>{!configured&&<p role="alert">Admin password must be configured on the server before signing in.</p>}<div className="mp-admin-form-grid"><label className="full"><span>Password</span><input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label></div>{error&&<p role="alert">{error}</p>}<button type="submit" className="mp-btn-gold" disabled={busy||!configured}>{busy?'Signing in…':'Sign in'}</button></form></section>;
}
