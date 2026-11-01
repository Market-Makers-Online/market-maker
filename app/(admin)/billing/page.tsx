import { redirect } from "next/navigation";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { auth } from "@/auth";
import { getOrderData } from "@/lib/api";
import { formatDate } from "@/lib/utils";

const statusStyle: Record<string, { label: string; dot: string; text: string }> = {
   success: { label: 'Paid', dot: 'bg-open', text: 'text-open' },
   pending: { label: 'Pending', dot: 'bg-soon', text: 'text-soon' },
   cancelled: { label: 'Cancelled', dot: 'bg-destructive', text: 'text-destructive' },
   failed: { label: 'Failed', dot: 'bg-destructive', text: 'text-destructive' },
};

export default async function Billing() {
   const session = await auth();
   if (!session)
      redirect('/login');

   const orders = await getOrderData(session.user.id);

   return (
      <div>
         <p className="text-muted-foreground">Every payment for your course batches, newest first.</p>

         {orders && orders.length > 0 ? (
            <div data-reveal className="mt-8 overflow-x-auto">
               <table className="figures w-full min-w-[34rem] border-t-2 border-ink text-left">
                  <thead>
                     <tr className="border-b border-rule text-sm text-muted-foreground">
                        <th scope="col" className="py-3 pr-4 font-medium">Invoice</th>
                        <th scope="col" className="py-3 pr-4 font-medium">Date</th>
                        <th scope="col" className="py-3 pr-4 text-right font-medium">Amount</th>
                        <th scope="col" className="py-3 pl-4 font-medium">Status</th>
                     </tr>
                  </thead>
                  <tbody>
                     {orders.map((order) => {
                        const s = statusStyle[order.status] ?? { label: order.status, dot: 'bg-muted-foreground/50', text: 'text-muted-foreground' };
                        return (
                           <tr key={order.id} className="border-b border-rule hover:bg-paper">
                              <td className="py-4 pr-4 font-medium">{order.transactionId}</td>
                              <td className="py-4 pr-4 text-muted-foreground">{formatDate(order.createdAt)}</td>
                              <td className="py-4 pr-4 text-right font-semibold">₹{parseFloat(order.amount.toFixed(2)).toLocaleString('en-IN')}</td>
                              <td className="py-4 pl-4">
                                 <span className={cn('inline-flex items-center gap-2 text-sm font-medium', s.text)}>
                                    <span aria-hidden className={cn('size-2 rounded-full', s.dot)} />
                                    {s.label}
                                 </span>
                              </td>
                           </tr>
                        );
                     })}
                  </tbody>
               </table>
            </div>
         ) : (
            <div className="mt-8">
               <h2 className="text-2xl font-bold">No payments yet</h2>
               <p className="mt-2 max-w-[55ch] text-muted-foreground">Payments appear here after you enrol in a batch.</p>
               <Link href="/courses" className={cn(buttonVariants({ size: 'lg' }), 'mt-6 h-11 px-6 text-base')}>
                  Browse courses
               </Link>
            </div>
         )}
      </div>
   )
}
