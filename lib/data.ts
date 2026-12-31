export type Transaction = { id:string; customer:string; email:string; date:string; amount:number; status:'Paid'|'Pending'|'Refunded'; method:string };
export const revenueData = [
 {month:'Jan',revenue:18200,expenses:9200},{month:'Feb',revenue:21400,expenses:10500},{month:'Mar',revenue:19800,expenses:9800},{month:'Apr',revenue:25600,expenses:12200},{month:'May',revenue:27800,expenses:13500},{month:'Jun',revenue:30200,expenses:14100},{month:'Jul',revenue:28900,expenses:13800},{month:'Aug',revenue:34200,expenses:15800},{month:'Sep',revenue:31800,expenses:14900},{month:'Oct',revenue:37600,expenses:17100},{month:'Nov',revenue:40500,expenses:18600},{month:'Dec',revenue:43800,expenses:19400}
];
export const transactions:Transaction[] = [
 {id:'TX-2048',customer:'Olivia Rhye',email:'olivia@example.com',date:'2026-12-30',amount:249,status:'Paid',method:'Visa •••• 4242'},
 {id:'TX-2047',customer:'Phoenix Baker',email:'phoenix@example.com',date:'2026-12-29',amount:129,status:'Pending',method:'Mastercard •••• 8831'},
 {id:'TX-2046',customer:'Lana Steiner',email:'lana@example.com',date:'2026-12-28',amount:590,status:'Paid',method:'UPI'},
 {id:'TX-2045',customer:'Demi Wilkinson',email:'demi@example.com',date:'2026-12-27',amount:89,status:'Refunded',method:'Visa •••• 1098'},
 {id:'TX-2044',customer:'Candice Wu',email:'candice@example.com',date:'2026-12-26',amount:320,status:'Paid',method:'UPI'},
 {id:'TX-2043',customer:'Natali Craig',email:'natali@example.com',date:'2026-12-25',amount:175,status:'Paid',method:'Mastercard •••• 2210'},
 {id:'TX-2042',customer:'Drew Cano',email:'drew@example.com',date:'2026-12-24',amount:410,status:'Pending',method:'Visa •••• 4242'}
];
export const formatCurrency=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
