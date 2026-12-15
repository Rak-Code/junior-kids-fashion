/**
 * Error reporting utility - local logging only
 * This replaces the previous Lovable integration with a simpler local logging approach
 */

export function reportLovableError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  
  // Log errors to console in development for debugging
  if (process.env.NODE_ENV === "development") {
    console.error("Application Error:", {
      error,
      context,
      timestamp: new Date().toISOString(),
      route: window.location.pathname,
    });
  }
}
