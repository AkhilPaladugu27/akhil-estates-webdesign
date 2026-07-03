import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do I schedule a private property tour?",
    a: "Reach out through our contact form or call the office directly. A dedicated advisor will coordinate a private showing at a time that works for you, typically within 24-48 hours.",
  },
  {
    q: "Do you work with buyers outside your listed markets?",
    a: "Yes. Through our national referral network, we can connect you with a trusted partner advisor in most major U.S. markets, while remaining your single point of contact throughout the process.",
  },
  {
    q: "What fees should I expect as a buyer?",
    a: "Buyer representation is typically compensated by the seller at closing. Any exceptions are disclosed and discussed transparently before you sign a representation agreement.",
  },
  {
    q: "Can you help with financing or mortgage pre-approval?",
    a: "We work with a curated network of jumbo and conventional lenders and can make introductions to help you get pre-approved before you begin touring homes.",
  },
  {
    q: "Do you handle rental properties as well as sales?",
    a: "Yes — our leasing team represents premium rental properties and can help you find or list a rental with the same level of care as a sale transaction.",
  },
];

export function FAQ() {
  return (
    <div className="mx-auto max-w-3xl">
      <Accordion type="single" collapsible>
        {faqs.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
