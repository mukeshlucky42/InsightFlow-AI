import {NextResponse} from 'next/server';import {isAuthenticated} from '@/lib/auth';import {transactions} from '@/lib/data';
export async function GET(){if(!(await isAuthenticated()))return NextResponse.json({error:'Unauthorized'},{status:401});return NextResponse.json({data:transactions,total:transactions.length});}
