import type { Metadata } from 'next';import './globals.css';
export const metadata:Metadata={title:'InsightFlow AI | Business Intelligence',description:'AI-powered business analytics and SaaS dashboard'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
