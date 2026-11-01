import { Fragment } from 'react';
import {
   Breadcrumb,
   BreadcrumbItem,
   BreadcrumbLink,
   BreadcrumbSeparator,
   BreadcrumbList,
   BreadcrumbPage
} from '@/components/ui/breadcrumb';
import Link from 'next/link';
import { BreadcrumbType } from '@/models/breadcrumbType';
import { cn } from '@/lib/utils';

export default function BreadcrumbWrap({ items, className, tone = 'light' }: { items: BreadcrumbType[], className?: string, tone?: 'light' | 'dark' }) {
   const dark = tone === 'dark';
   return (
      <Breadcrumb data-reveal className={className}>
         <BreadcrumbList>
            {items.map((item, idx) => (
               <Fragment key={idx}>
                  {item.href ?
                     <BreadcrumbItem>
                        <BreadcrumbLink asChild className={cn('font-semibold hover:underline', dark ? 'text-sky-300 hover:text-sky-200' : 'text-primary hover:text-primary')}>
                           <Link href={item.href || ''}>{item.label}</Link>
                        </BreadcrumbLink>
                     </BreadcrumbItem> :
                     <BreadcrumbItem>
                        <BreadcrumbPage className={dark ? 'text-white/80' : 'text-foreground'}>
                           {item.label}
                        </BreadcrumbPage>
                     </BreadcrumbItem>
                  }
                  {(idx + 1) < items.length &&
                     <BreadcrumbSeparator className={dark ? 'text-white/50' : 'text-muted-foreground'} />
                  }
               </Fragment>
            ))}
         </BreadcrumbList>
      </Breadcrumb>
   )
}
