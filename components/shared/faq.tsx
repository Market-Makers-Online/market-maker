import {
   Accordion,
   AccordionItem,
   AccordionTrigger,
   AccordionContent,
} from "@/components/ui/accordion"
import SectionHeading from "./sectionHeading"
import { RichText } from "../richText"

export default function Faq({ props }: { props: any }) {
   return (
      <section className="bg-background py-20 md:py-28">
         <div className="container grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
               <SectionHeading
                  className="mb-0 lg:sticky lg:top-28"
                  title={props.sectionHeading.title}
                  description={props.sectionHeading.subtitle}
               />
            </div>
            <Accordion type="single" collapsible className="border-t border-rule lg:col-span-8">
               {props.items && props.items.map((faq: { id: string, question: string, answer: any }) => (
                  <AccordionItem key={faq.id} data-reveal value={`faq-${faq.id}`} className="border-b border-rule">
                     <AccordionTrigger className="py-5 text-left text-lg font-semibold hover:no-underline cursor-pointer">
                        {faq.question}
                     </AccordionTrigger>
                     <AccordionContent className="max-w-[65ch] pb-6 text-base leading-relaxed text-muted-foreground">
                        <RichText data={faq.answer} />
                     </AccordionContent>
                  </AccordionItem>
               ))}
            </Accordion>
         </div>
      </section>
   )
}
