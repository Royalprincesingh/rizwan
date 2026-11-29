import {NextResponse} from 'next/server';
import {isAdmin,sameOrigin} from '@/lib/adminSession';
import {saveImage,listAssets,readReplacements,setReplacement,MAX_IMAGE} from '@/lib/mediaStore';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const failure=(error:string,status:number)=>NextResponse.json({error},{status});
async function authorize(req?:Request){if(!await isAdmin())return failure('Admin session expired. Sign in again.',401);if(req&&!sameOrigin(req))return failure('Invalid request origin. Open the admin on the same website address.',403);return null;}
export async function GET(){const denied=await authorize();if(denied)return denied;try{return NextResponse.json({assets:listAssets(),replacements:readReplacements()},{headers:{'Cache-Control':'private, no-store'}});}catch(err){console.error('Media listing failed',err);return failure('Unable to load website media. Check server storage.',500);}}
export async function POST(req:Request){
 const denied=await authorize(req);if(denied)return denied;
 try{
   if(Number(req.headers.get('content-length')||0)>MAX_IMAGE+65536)return failure('Image exceeds 8 MB',413);
   if(!req.headers.get('content-type')?.includes('multipart/form-data'))return failure('Invalid upload request. Select a photo file.',400);
   const form=await req.formData();const file=form.get('image');
   if(!file||typeof file==='string'||!file.size)return failure('No image selected.',400);
   if(file.size>MAX_IMAGE)return failure('Image exceeds 8 MB',413);
   const id=saveImage(Buffer.from(await file.arrayBuffer()));
   return NextResponse.json({id,url:'/api/media/'+id},{headers:{'Cache-Control':'no-store'}});
 }catch(err){
   console.error('Media upload failed',err);
   const message=err instanceof Error?err.message:'';
   if(/Only JPG|at most/.test(message))return failure(message,400);
   const code=(err as NodeJS.ErrnoException)?.code;
   if(code==='ENOSPC')return failure('Server storage is full. Free disk space and retry.',507);
   if(code==='EACCES'||code==='EPERM'||code==='EROFS')return failure('Upload directory is not writable. Check RIWAAZ_MEDIA_DIR permissions.',500);
   return failure('Image could not be saved. Check server logs and storage configuration.',500);
 }
}
export async function PUT(req:Request){
 const denied=await authorize(req);if(denied)return denied;
 try{const {asset,id}=await req.json();if(typeof asset!=='string'||(id!==null&&typeof id!=='string'))return failure('Invalid image selection',400);setReplacement(asset,id);return NextResponse.json({ok:true});}
 catch(err){console.error('Media replacement failed',err);const message=err instanceof Error?err.message:'';return /Unknown/.test(message)?failure(message,400):failure('Unable to save website image replacement. Check server storage.',500);}
}
