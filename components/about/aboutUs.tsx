import SectionHeading from '../shared/sectionHeading'
import { RichText } from '../richText'

export default function AboutUs({ props }: { props: any }) {
   return (
      <section className="py-24">
         <div className="container">
            <SectionHeading
               badge={props.sectionHeading.badge}
               title={props.sectionHeading.title}
               description={props.sectionHeading.subtitle}
            />
            <div data-reveal className="text-lg text-muted-foreground leading-relaxed">
               <RichText data={props.content} />
            </div>
         </div>
      </section>
   )
}
