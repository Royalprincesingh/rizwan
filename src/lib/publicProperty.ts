import type { HotelProperty } from '@/data/multiPropertyData';
export function publicProperty(p: HotelProperty): HotelProperty {
 const rooms=p.rooms.filter(r=>r.published!==false);
 const reviews=p.reviews.filter(r=>r.published===true).map(r=>({id:r.id,guestName:r.guestName,tripType:r.tripType,rating:r.rating,date:r.date,comment:r.comment,published:true}));
 const mean=reviews.length?reviews.reduce((sum,r)=>sum+r.rating,0)/reviews.length:0;
 return {...p,rooms,reviews,startingPrice:rooms.length?Math.min(...rooms.map(r=>r.offerPrice)):0,ratingSummary:reviews.length?mean.toFixed(1)+' ★ · '+reviews.length+' guest '+(reviews.length===1?'review':'reviews'):'Guest reviews coming soon'};
}
