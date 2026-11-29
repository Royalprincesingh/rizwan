import {NextResponse} from 'next/server';
import {isAdmin,sameOrigin} from '@/lib/adminSession';
import {saveImage,listAssets,readReplacements,setReplacement,MAX_IMAGE} from '@/lib/mediaStore';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const denied=()=>NextResponse.json({error:'Unauthorized'},{status:403});
export async function GET(){if(!await isAdmin())return denied();try{return NextResponse.json({assets:listAssets(),replacements:readReplacements()},{headers:{'Cache-Control':'private, no-store'}});}catch{return NextResponse.json({error:'Unable to load website media'},{status:500});}}
export async function POST(req:Request){
 if(!await isAdmin()||!sameOrigin(req))return denied();
 try{const size=Number(req.headers.get('content-length')||0);if(size>MAX_IMAGE+65536)return NextResponse.json({error:'Image exceeds 8 MB'},{status:413});const form=await req.formData();const file=form.get('image');if(!file||typeof file==='string'||file.size>MAX_IMAGE||!file.size)return NextResponse.json({error:'Select an image up to 8 MB'},{status:400});const id=saveImage(Buffer.from(await file.arrayBuffer()));return NextResponse.json({id,url:'/api/media/'+id});}
 catch(err){return NextResponse.json({error:err instanceof Error&&/Only JPG|at most/.test(err.message)?err.message:'Image upload failed'},{status:400});}
}
export async function PUT(req:Request){if(!await isAdmin()||!sameOrigin(req))return denied();try{const {asset,id}=await req.json();if(typeof asset!=='string'||(id!==null&&typeof id!=='string'))throw Error('Invalid image selection');setReplacement(asset,id);return NextResponse.json({ok:true});}catch{return NextResponse.json({error:'Unable to update website image'},{status:400});}}
