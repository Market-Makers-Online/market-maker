import Image from 'next/image';
import SectionHeading from '../shared/sectionHeading';

export default function Feature({ props }: { props: any }) {
   return (
      <section className="bg-background py-20 md:py-28">
         <div className="container">
            <SectionHeading
               title={props.sectionHeading.title}
               description={props.sectionHeading.subtitle}
            />

            <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
               {props.features.map((feature: { id: string; icon: { url: string; alt: string }; title: string; description: string }) => (
                  <div key={feature.id} data-reveal className="border-t-2 border-ink pt-5">
                     {feature.icon?.url && (
                        <Image
                           className="mb-4 size-10"
                           src={feature.icon.url}
                           alt={feature.icon.alt || ''}
                           height={64}
                           width={64} />
                     )}
                     <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
                     <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>
   )
}
