import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "./data";
import { SectionHeader, SectionWrapper } from "./primitives";

export function FAQSection() {
  return (
    <SectionWrapper id="faq" className="bg-[var(--surface-2)]">
      <SectionHeader
        eyebrow="FAQ"
        title="Pertanyaan Umum Seputar Trekking Sentul"
        description="Jawaban singkat dan jelas untuk membantu Anda menyiapkan trip di area Sentul, Bogor."
      />
      <Accordion type="single" collapsible className="rounded-none border-0 bg-transparent">
        {faqs.map((faq, idx) => (
          <AccordionItem
            key={faq.question}
            value={`faq-${idx}`}
            className="mb-1 bg-[#f6f3ec] rounded-none border border-black/10 not-last:border-b-0"
          >
            <AccordionTrigger className="rounded-none px-6 py-4 text-left text-base leading-7 text-[var(--foreground)] hover:no-underline md:text-lg">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="rounded-none px-6 pb-5 text-sm leading-6 text-[var(--muted)] md:text-base md:leading-7">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionWrapper>
  );
}
