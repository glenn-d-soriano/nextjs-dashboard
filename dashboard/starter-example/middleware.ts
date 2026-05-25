// middleware.ts
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
 
export default NextAuth(authConfig).auth;
 
export const config = {
  // Matches all request paths except api, static assets, images, or files ending in .png
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};