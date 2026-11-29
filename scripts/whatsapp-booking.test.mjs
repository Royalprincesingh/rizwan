import assert from 'node:assert/strict';
import {addDays,normalizeWhatsApp,propertyEnquiryUrl,indiaToday} from '../src/lib/whatsappBooking.mjs';
const properties=[{"shortName":"Hotel 01","branchArea":"Sitapur Road","address":"Address 1","whatsapp":"918765000122"},{"shortName":"Hotel 02","branchArea":"Gomti Nagar","address":"Address 2","whatsapp":"919120000575"}];
const details={"name":"A & B","phone":"9876543210","checkin":"2026-12-05","checkout":"2026-12-06","roomName":"Deluxe","adults":2,"children":0,"rooms":1,"promo":"","notes":"Test ₹"};
for (const property of properties) {
 const url=new URL(propertyEnquiryUrl(property,details));
 assert.equal(url.hostname,'wa.me');
 assert.equal(url.pathname,'/'+property.whatsapp);
 assert.ok(url.searchParams.get('text').includes('Location: '+property.branchArea));
 assert.ok(url.searchParams.get('text').includes('Guest Name: A & B'));
 assert.ok(url.searchParams.get('text').includes('Check-in: 05-12-2026'));
}
assert.equal(normalizeWhatsApp('87650 00122'),'918765000122');
assert.equal(normalizeWhatsApp('abc9876543210'),'');
assert.throws(()=>propertyEnquiryUrl({...properties[0],whatsapp:''},details));
assert.equal(addDays('2026-12-31',1),'2027-01-01');
assert.match(indiaToday(),/^\d{4}-\d{2}-\d{2}$/);
console.log('WhatsApp booking helper tests passed');
