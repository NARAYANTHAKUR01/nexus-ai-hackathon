import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What could be the size of the team?",
    a: "Teams can consist of 2-4 members. Solo participation is also welcome but we encourage teamwork for a better hackathon experience.",
  },
  {
    q: "What is the participation fee?",
    a: "Only a creative mind, enthusiasm, and interest are required to participate in the hackathon. In short, the hackathon is entirely free and without monetary charges.",
  },
  {
    q: "Will my travel expenses be reimbursed?",
    a: "Since this is a student-run hackathon, we will not be able to cover your travel expenses.",
  },
  {
    q: "Who can participate?",
    a: "Any student with a zeal to innovate and have some fun with creativity can apply. But the status of your application can be changed anytime by the organizing team. The final decision is vested with the organizing team.",
  },
  {
    q: "Can I participate online?",
    a: "No, since NEXUS is a completely offline hackathon, online participation is not encouraged.",
  },
  {
    q: "What all things do you need to bring while attending the hackathon?",
    a: "You should bring your laptop, chargers, extension cords, and any other hardware you might need. Furthermore it is mandatory to bring a physical copy of your undertaking form signed by your college authority and a valid govt. ID.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 px-4">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-display font-bold text-center mb-16"
      >
        <span className="text-gradient">FAQ</span>
      </motion.h2>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <AccordionItem value={`faq-${i}`} className="glass rounded-xl px-6 border-border/50">
                <AccordionTrigger className="text-foreground text-left font-medium hover:text-primary transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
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
