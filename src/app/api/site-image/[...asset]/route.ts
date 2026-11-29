import {originalFile,readReplacements,uploadedFile,imageResponse} from '@/lib/mediaStore';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(_req:Request,{params}:{params:Promise<{asset:string[]}>}){const key=(await params).asset.join('/');const original=originalFile(key);if(!original)return new Response('Image not found',{status:404});try{const id=readReplacements()[key];const replacement=id&&uploadedFile(id);return imageResponse(replacement||original);}catch{return imageResponse(original);}}
