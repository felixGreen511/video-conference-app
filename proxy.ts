import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
//createRouterMatcher allows you to specify which routes should be protected by Clerk's authentication middleware. In this case, we want to protect all routes except for Next.js internals and static files, unless they are found in search params. We also want to always run the middleware for API routes.
 const protectedRoutes = createRouteMatcher([
    '/',
    '/upcomings',
    '/recordings',
    '/previous',
    'personal-meetings',
    '/meetings(.*)'
 ])
export default clerkMiddleware((auth, req) => {
  if (protectedRoutes(req)) auth();
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}