'use client'

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";

function PaymentConfirmationContent() {
  const params = useSearchParams()
  const course = params.get("course") ?? "—"
  const batch = params.get("batch") ?? "—"
  const amount = params.get("amount") ?? "—"
  const paymentId = params.get("paymentId") ?? "—"
  const email = params.get("email") ?? "—"

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card>
            <CardHeader className="text-center pb-2">
              {/* The one authored moment: the badge settles, then the tick draws itself. */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto mb-4"
              >
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                  <svg viewBox="0 0 24 24" aria-hidden className="h-10 w-10 fill-none stroke-white stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]">
                    <motion.path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.45, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                </div>
              </motion.div>
              <CardTitle className="text-2xl md:text-3xl text-green-600">Payment Successful!</CardTitle>
              <p className="text-muted-foreground mt-2">Thank you for your enrollment</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-muted/50 rounded-xl p-6 space-y-4">
                <h3 className="font-semibold text-lg">Order Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Course</span>
                    <span className="font-medium text-right max-w-[280px]">{course}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Batch</span>
                    <span className="font-medium text-right max-w-[280px]">{batch}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount Paid</span>
                    <span className="font-bold text-primary">
                      ₹{Number(amount).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Transaction ID</span>
                    <span className="font-mono text-sm break-all text-right max-w-[280px]">{paymentId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email</span>
                    <span className="text-right max-w-[280px] break-all">{email}</span>
                  </div>
                </div>
              </div>

              <div className="bg-primary/10 rounded-xl p-4 text-center">
                <p className="text-sm">
                  A confirmation email has been sent to your registered email address.
                </p>
              </div>

              <Link href="/dashboard">
                <Button className="w-full gap-2">
                  Go to Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

export default function PaymentConfirmation() {
  return (
    <Suspense>
      {/* Reduced motion keeps the fades and drops the movement; the tick still draws, as that is the confirmation itself. */}
      <MotionConfig reducedMotion="user">
        <PaymentConfirmationContent />
      </MotionConfig>
    </Suspense>
  )
}
