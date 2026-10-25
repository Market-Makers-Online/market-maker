"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
   { label: "My learning", href: "/dashboard" },
   { label: "Payments", href: "/billing" },
   { label: "Profile", href: "/profile" },
];

/** Title and tabs for the dark account band (Udemy "My learning" pattern). */
export function DashboardNav({ firstName, logout }: { firstName?: string; logout: React.ReactNode }) {
   const pathname = usePathname();
   const current = navItems.find((i) => i.href === pathname);

   return (
      <>
         <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
               {firstName && <p className="text-white/70">Hi, {firstName.trim()}</p>}
               <h1 className="text-4xl font-bold md:text-5xl">{current?.label ?? "My account"}</h1>
            </div>
            <div className="text-white [&_button]:text-white [&_button:hover]:bg-white/10">{logout}</div>
         </div>

         <nav aria-label="Account" className="mt-8 flex gap-7 overflow-x-auto">
            {navItems.map((item) => {
               const isActive = pathname === item.href;
               return (
                  <Link
                     key={item.href}
                     href={item.href}
                     aria-current={isActive ? "page" : undefined}
                     className={cn(
                        "whitespace-nowrap border-b-4 pb-3 font-semibold transition-colors focus-visible:outline-none focus-visible:text-white",
                        isActive ? "border-white text-white" : "border-transparent text-white/65 hover:text-white"
                     )}
                  >
                     {item.label}
                  </Link>
               );
            })}
         </nav>
      </>
   );
}
