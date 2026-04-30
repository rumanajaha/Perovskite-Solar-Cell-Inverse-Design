
import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import React from "react";
function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#020617] px-4 text-white">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-md bg-[#38BDF8] px-4 py-2 text-sm font-medium text-[#020617]">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}



export const Route = createRootRoute({
  component: () => (
    <>
      {/* <div className="p-2 flex gap-2 text-sm border-b border-white/10 bg-[#020617]">
        <Link to="/" className="[&.active]:font-bold text-[#38BDF8]">Home</Link>
        <Link to="/design" className="[&.active]:font-bold text-[#38BDF8]">Design</Link>
      </div> */}
      <Outlet />
    </>
  ),
})