import Image from 'next/image'
import courseImage from '@/public/assets/course_sample.jpeg';
import SectionHeading from '@/components/shared/sectionHeading';

export default function WhyChooseUs({ props }: { props: any }) {
   return (
      <section className="bg-paper py-20 md:py-28">
         <div className="container">
            <SectionHeading
               title={props.sectionHeading.title}
               description={props.sectionHeading.subtitle}
            />
            <div className="grid items-start gap-12 lg:grid-cols-12">
               <div className="lg:col-span-5">
                  <Image
                     src={props?.image?.url || courseImage}
                     alt=""
                     data-reveal
                     width={props?.image?.width || 1000}
                     height={props?.image?.height || 1000}
                     sizes="(min-width: 1024px) 40vw, 100vw"
                     className="h-auto w-full rounded-xl border border-rule bg-background"
                  />
               </div>
               <ul className="lg:col-span-7">
                  {props.points && props.points.map((point: { id: string, title: string, description: string }) => (
                     <li key={point.id} data-reveal className="border-t border-rule py-6 first:border-t-0 first:pt-0">
                        <h3 className="mb-1 text-xl font-bold">{point.title}</h3>
                        <p className="max-w-[60ch] text-muted-foreground">{point.description}</p>
                     </li>
                  ))}
               </ul>
            </div>
         </div>
      </section>
   )
}
