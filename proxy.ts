import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const signInRoute = process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL ?? "/sign-in";
const signUpRoute = process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL ?? "/sign-up";
const publicRoutes = ["/", signInRoute, signUpRoute].filter(
  (route, index, routes) => route && routes.indexOf(route) === index,
);

const publicRoutePatterns = publicRoutes.map((route) => {
  if (route === "/") {
    return "/";
  }

  return `${route.replace(/\/$/, "")}(.*)`;
});

const isPublicRoute = createRouteMatcher(publicRoutePatterns);

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
