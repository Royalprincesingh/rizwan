export function indiaToday(): string;
export function addDays(date: string, days: number): string;
export function normalizeWhatsApp(value: string): string;
export function buildWhatsAppUrl(number: string, message: string): string;
type Property = {shortName:string;branchArea:string;address:string;whatsapp:string};
type Details = {name:string;phone:string;checkin:string;checkout:string;roomName?:string;adults:number;children:number;rooms:number;promo:string;notes:string};
export function buildEnquiryMessage(property:Property,details:Details):string;
export function propertyEnquiryUrl(property:Property,details:Details):string;
