'use client';
import {useState} from 'react';
import {Upload} from 'lucide-react';
export async function uploadImage(file:File){if(file.size>8*1024*1024)throw Error('Image must be under 8 MB');const data=new FormData();data.append('image',file);const res=await fetch('/api/media',{method:'POST',body:data});const result=await res.json();if(!res.ok)throw Error(result.error||'Upload failed');return result as {id:string;url:string};}
export default function AdminImageUpload({label='Upload image',multiple=false,onUploaded}:{label?:string;multiple?:boolean;onUploaded:(urls:string[])=>Promise<void>|void}){
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 return <div className="admin-upload-control"><label className="mp-btn-outline" style={{display:'inline-flex',cursor:busy?'wait':'pointer',alignItems:'center',gap:8}}><Upload size={15}/>{busy?'Uploading…':label}<input aria-label={label} type="file" accept="image/jpeg,image/png,image/webp" multiple={multiple} disabled={busy} style={{maxWidth:210}} onChange={async e=>{const input=e.currentTarget,files=Array.from(input.files||[]);if(!files.length)return;setError('');setBusy(true);try{if(files.length>20)throw Error('Select at most 20 photos per batch');const urls:string[]=[];for(const file of files)urls.push((await uploadImage(file)).url);await onUploaded(urls);}catch(err){setError(err instanceof Error?err.message:'Upload failed');}finally{input.value='';setBusy(false);}}}/></label>{error&&<p role="alert" style={{color:'#b42318'}}>{error}</p>}<small>JPG, PNG, WebP · up to 8 MB per photo</small></div>;
}
