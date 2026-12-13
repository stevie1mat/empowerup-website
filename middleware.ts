import { NextRequest, NextResponse } from "next/server";

const maintenancePage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Under maintenance | MahaCura</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100vh; min-height: 100svh; display: grid; place-items: center; padding: 24px; background: linear-gradient(150deg, #fff 10%, #f0fdf9 100%); color: #004d40; font-family: Arial, Helvetica, sans-serif; }
      main { width: 100%; max-width: 560px; text-align: center; padding: 56px 24px; }
      .brand { font-size: 24px; font-weight: 700; letter-spacing: -.8px; margin: 0 0 64px; }
      .status { display: inline-block; padding: 9px 16px; border: 1px solid #c0e6dc; border-radius: 999px; color: #06765e; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; }
      h1 { margin: 24px 0 20px; font-size: clamp(36px, 8vw, 56px); line-height: 1.08; letter-spacing: -2px; }
      .message { margin: 0 auto; max-width: 390px; color: #526963; font-size: 17px; line-height: 1.75; }
      .thanks { margin: 48px 0 0; color: #526963; font-size: 14px; }
    </style>
  </head>
  <body>
    <main>
      <p class="brand">MahaCura</p>
      <span class="status">Under maintenance</span>
      <h1>A little care<br />behind the scenes.</h1>
      <p class="message">We're making improvements to MahaCura. Our website is temporarily unavailable. Please check back soon.</p>
      <p class="thanks">Thank you for your patience.</p>
    </main>
  </body>
</html>`;

export function middleware(request: NextRequest) {
  // Maintenance is enabled by default. Set MAINTENANCE_MODE=false to reopen.
  if (process.env.MAINTENANCE_MODE === "false") {
    return NextResponse.next();
  }

  const headers = {
    "Cache-Control": "no-store, max-age=0",
    "Retry-After": "3600",
  };

  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      { error: "MahaCura is under maintenance. Please try again later." },
      { status: 503, headers }
    );
  }

  return new NextResponse(maintenancePage, {
    status: 503,
    headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon).*)"],
};
