import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
export const SESSION_COOKIE='insightflow_session';
export async function isAuthenticated(){ const jar=await cookies(); return jar.get(SESSION_COOKIE)?.value==='demo-session'; }
export async function requireAuth(){ if(!(await isAuthenticated())) redirect('/login'); }
