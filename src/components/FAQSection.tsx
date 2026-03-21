import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is the allowed team size?",
    a: "Each team must have 4 members. You may optionally add 1 mentor, and the mentor should be a faculty member from the same institute/university.",
  },
  {
    q: "Is there any registration or participation fee?",
    a: "Yes. The participation fee is INR 1000 per team member.",
  },
  {
    q: "Will travel or accommodation expenses be reimbursed?",
    a: "As this is a student-run event, we are currently unable to reimburse travel or accommodation costs.",
  },
  {
    q: "Will food and stay be provided during the hackathon?",
    a: "Yes. Free food and free stay will be provided to participants.",
  },
  {
    q: "Who is eligible to participate?",
    a: "Any student passionate about solving problems, building innovative projects, and learning through collaboration is welcome to apply. Application review and final selection are at the discretion of the organizing team.",
  },
  {
    q: "Is online participation available?",
    a: "No. CodeSrijan is an offline hackathon, so participants must be physically present at the venue.",
  },
  {
    q: "What should I bring to the hackathon venue?",
    a: "Please carry your laptop, chargers, extension board, and any hardware required for your project. You must also bring a valid government ID and a physical copy of the undertaking form signed by your college authority.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="relative py-24 px-4 overflow-hidden bg-[#0a0612]">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 40% at 30% 80%, hsl(0 85% 55% / 0.05), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-14"
        style={{
          backgroundImage: "radial-gradient(hsl(var(--foreground) / 0.1) 1px, transparent 1px)",
          backgroundSize: "9px 9px",
        }}
      />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 text-3xl md:text-5xl font-display font-bold text-center mb-16"
      >
        <span className="text-gradient">Frequently Asked Questions</span>
      </motion.h2>

      <div className="max-w-5xl mx-auto relative z-10">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <AccordionItem
                value={`faq-${i}`}
                className="rounded-3xl border border-primary/25 bg-gradient-to-b from-[hsl(260_15%_12%/0.92)] to-[hsl(260_20%_6%/0.94)] px-2 py-2 shadow-lg hover:border-primary/40 transition-colors"
              >
                <AccordionTrigger className="rounded-2xl px-5 py-5 text-left text-xl md:text-2xl font-display font-bold text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pt-0 pb-2">
                  <div className="mx-2 rounded-2xl border border-primary/30 bg-background/65 px-6 py-5 text-base leading-relaxed text-foreground/85 backdrop-blur-sm">
                    {faq.a}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
