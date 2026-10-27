import { BreadcrumbType } from '@/models/breadcrumbType'
import BreadcrumbWrap from './breadcrumbWrap';

export default function Banner({ props, pageTitle }: { props: any, pageTitle?: string }) {

   const breadcrumbItems: BreadcrumbType[] = [
      { label: 'Home', href: '/' },
      { label: pageTitle || '' },
   ]

   return (
      <section className="border-b border-rule bg-paper">
         <div className="container py-10 md:py-12">
            <BreadcrumbWrap items={breadcrumbItems} />
            <h1 data-reveal className="mt-4 max-w-4xl text-4xl font-bold md:text-5xl">
               {props.title}
            </h1>
            {props.subtitle &&
               <p data-reveal className="mt-3 max-w-[60ch] text-lg text-muted-foreground text-pretty">
                  {props.subtitle}
               </p>
            }
         </div>
      </section>
   )
}
