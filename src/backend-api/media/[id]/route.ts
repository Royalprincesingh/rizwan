import {uploadedFile,imageResponse} from '@/lib/mediaStore';
export const runtime='nodejs';
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){const {id}=await params;const file=uploadedFile(id);return file?imageResponse(file,true):new Response('Image not found',{status:404});}
