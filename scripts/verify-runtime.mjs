import assert from 'node:assert/strict';
const base=process.env.TEST_BASE_URL || 'http://localhost:3000';
const origin={Origin:base};
const password=process.env.RIWAAZ_ADMIN_PASSWORD;
assert.ok(password && password.length>=16,'Set RIWAAZ_ADMIN_PASSWORD for the isolated test server');
const get=async(path,options={})=>fetch(base+path,options);
for(const path of ['/', '/booking','/properties','/rooms','/gallery','/contact','/admin']){
 const r=await get(path);assert.equal(r.status,200,path);assert.ok((await r.text()).includes('<html'),path+' HTML');
}
const publicData=await (await get('/api/cms')).json();
assert.equal(publicData.bookings.length,0);assert.equal(publicData.customers.length,0);
assert.ok(publicData.properties.length>=2);
assert.equal((await get('/api/media')).status,401);
assert.equal((await get('/api/bookings')).status,403);
assert.equal((await get('/api/bookings',{method:'POST'})).status,410);
const login=await get('/api/admin/session',{method:'POST',headers:{...origin,'Content-Type':'application/json'},body:JSON.stringify({password})});
assert.equal(login.status,200,'Admin login');const cookie=login.headers.get('set-cookie').split(';')[0];
const headers={...origin,Cookie:cookie};
assert.equal((await get('/api/media',{headers})).status,200,'Media access');
const bad=new FormData();bad.append('image',new Blob(['not an image'],{type:'text/plain'}),'bad.txt');
assert.equal((await get('/api/media',{method:'POST',headers,body:bad})).status,400,'Reject invalid image');
const form=new FormData();form.append('image',new Blob([Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR9sAAAAASUVORK5CYII=','base64')],{type:'image/png'}),'test.png');
const upload=await get('/api/media',{method:'POST',headers,body:form});assert.equal(upload.status,200,'Image upload');const image=await upload.json();
const img=await get(image.url);assert.equal(img.status,200,'Uploaded image read');assert.equal(img.headers.get('content-type'),'image/png');
const media=await (await get('/api/media',{headers})).json();
const asset=media.assets.find(a=>a==='images/hero/riwaaz-luxury-room-hero.png');
assert.ok(asset,'Homepage banner is listed');
const previous=media.replacements[asset]||null;
try{
 const replacement=await get('/api/media',{method:'PUT',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({asset,id:image.id})});
 assert.equal(replacement.status,200,'Replace banner');
 const replaced=await get('/'+asset+'?runtime-test='+Date.now());
 assert.equal(replaced.status,200);assert.equal(replaced.headers.get('content-type'),'image/png');
 assert.deepEqual(Buffer.from(await replaced.arrayBuffer()),Buffer.from(await (await get(image.url)).arrayBuffer()));
}finally{
 const restored=await get('/api/media',{method:'PUT',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({asset,id:previous})});
 assert.equal(restored.status,200,'Restore original banner');
}
assert.equal((await get('/api/admin/session',{method:'DELETE',headers})).status,200);
console.log('Runtime checks passed: public pages, CMS privacy, admin login, access control, image upload and retrieval');
