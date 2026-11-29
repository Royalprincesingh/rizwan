'use client';
import {useRef,useState} from 'react';
import {Upload,CheckCircle2} from 'lucide-react';
const MAX_BYTES=8*1024*1024;
const MAX_SOURCE_BYTES=40*1024*1024;
async function prepareImage(file:File):Promise<File>{
 if(!/\.(jpe?g|png|webp|heic|heif)$/i.test(file.name)&&!/^image\/(jpeg|png|webp|heic|heif)$/.test(file.type))throw Error('Select a JPG, PNG, WebP or compatible iPhone photo.');
 if(file.size>MAX_SOURCE_BYTES)throw Error('Original photo exceeds 40 MB. Export a smaller copy first.');
 if(file.size===0)throw Error('This photo is empty.');
 if(file.size<=MAX_BYTES&&/^image\/(jpeg|png|webp)$/.test(file.type))return file;
 const url=URL.createObjectURL(file);
 try{
   const image=new Image();image.src=url;
   try{await image.decode();}catch{throw Error('This photo cannot be decoded. Export it as JPG or PNG and try again.');}
   let scale=Math.min(1,3200/Math.max(image.naturalWidth,image.naturalHeight));
   for(let attempt=0;attempt<5;attempt++){
     const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
     const ctx=canvas.getContext('2d');if(!ctx)throw Error('Image processing is unavailable.');
     ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
     const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/jpeg',.88-attempt*.08));
     if(blob&&blob.size<=MAX_BYTES)return new File([blob],file.name.replace(/\.[^.]+$/,'')+'.jpg',{type:'image/jpeg'});
     scale*=.75;
   }
   throw Error('Could not reduce this photo below 8 MB.');
 }finally{URL.revokeObjectURL(url);}
}
export async function uploadImage(file:File){
 const prepared=await prepareImage(file);
 const data=new FormData();data.append('image',prepared);
 let res:Response;
 try{res=await fetch('/api/media',{method:'POST',body:data,credentials:'same-origin'});}catch{throw Error('Network error. Check your connection and try again.');}
 const result=await res.json().catch(()=>null);
 if(!res.ok){
   if(res.status===401||res.status===403)throw Error(result?.error||'Admin session expired. Sign in again.');
   if(res.status===413)throw Error('Server rejected the image size (HTTP 413). Check the reverse-proxy upload limit.');
   throw Error(result?.error||'Upload failed (HTTP '+res.status+').');
 }
 if(!result||typeof result.id!=='string'||typeof result.url!=='string')throw Error('Server did not return a valid image URL.');
 return result as {id:string;url:string};
}
export default function AdminImageUpload({label='Upload image',multiple=false,onUploaded}:{label?:string;multiple?:boolean;onUploaded:(urls:string[])=>Promise<void>|void}){
 const inputRef=useRef<HTMLInputElement>(null);
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[progress,setProgress]=useState(''),[success,setSuccess]=useState('');
 return <div className="admin-upload-control">
   <input ref={inputRef} aria-label={label} type="file" accept=".jpg,.jpeg,.png,.webp,.heic,.heif,image/jpeg,image/png,image/webp,image/heic,image/heif" multiple={multiple} disabled={busy} hidden onChange={async e=>{
      const input=e.currentTarget,files=Array.from(input.files||[]);if(!files.length)return;
      setError('');setSuccess('');setBusy(true);setProgress('');
      try{
        if(files.length>20)throw Error('Select at most 20 photos per batch.');
        const urls:string[]=[];
        for(let i=0;i<files.length;i++){setProgress('Preparing and uploading '+(i+1)+' / '+files.length);urls.push((await uploadImage(files[i])).url);}
        setProgress('Saving website changes…');await onUploaded(urls);
        setSuccess(urls.length===1?'Photo saved successfully.':urls.length+' photos saved successfully.');
      }catch(err){setError(err instanceof Error?err.message:'Upload failed.');}
      finally{input.value='';setBusy(false);setProgress('');}
   }}/>
   <button type="button" className="mp-btn-outline" disabled={busy} onClick={()=>inputRef.current?.click()}><Upload size={15}/>{busy?'Uploading…':label}</button>
   {progress&&<p role="status">{progress}</p>}
   {error&&<p role="alert" className="admin-upload-error">{error}</p>}
   {success&&<p role="status" className="admin-upload-success"><CheckCircle2 size={15}/>{success}</p>}
   <small>JPG, PNG, WebP · large photos automatically resized · HEIC if supported by browser</small>
 </div>;
}
