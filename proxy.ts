import { updateSession } from "@/lib/supabase/proxy";
import { type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images - .svg, .png, .jpg, .jpeg, .gif, .webp
     * Feel free to modify this pattern to include more paths.
     */
    // Exclude static assets like Next internals, favicon, images, and i18n locale JSON files under /locales
    "/((?!_next/static|_next/image|favicon.ico|locales/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
