import { redirect } from "next/navigation";
import { DashboardNav } from "@/components/shared/nav/dashboardNav";
import { auth } from "@/auth";
import { LogoutButton } from "@/components/auth/logoutButton";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
   const session = await auth();

   if (!session)
      redirect('/login');

   return (
      <main className="flex-1 bg-background">
         <div className="bg-ink text-white">
            <div className="container pt-10">
               <DashboardNav firstName={session.user?.firstName} logout={<LogoutButton />} />
            </div>
         </div>
         <div className="container py-10">
            {children}
         </div>
      </main>
   );
}
