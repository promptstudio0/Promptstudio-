import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Do I need a paid Midjourney or AI account to use these?",
    answer: "No, while these prompts are optimized for high-end generators like Midjourney v6 and DALL-E 3, they work beautifully on free generators as well. We provide specific parameter guides for different platforms."
  },
  {
    question: "How do I receive my prompts after purchase?",
    answer: "You'll receive instant access. A highly organized secure dashboard will unlock, and you'll also receive an email with a direct download link to a Notion workspace and PDF guide."
  },
  {
    question: "Can I use the generated images commercially?",
    answer: "Yes! Any image you generate using our prompts belongs entirely to you. You can use them for client work, print on demand, agency projects, or social media without any attribution required."
  },
  {
    question: "Do you offer refunds if I don't like the prompts?",
    answer: "Due to the digital nature of the product, we generally do not offer refunds. However, if you are experiencing technical difficulties, our support team is available 24/7 to guarantee you get the stunning results advertised."
  },
  {
    question: "Are these prompts beginner friendly?",
    answer: "Absolutely. We designed our VIP Prompt Packs to be 'Copy & Paste' ready. We also include a brief technical guide explaining how to tweak specific words to change colors, lighting, and subjects."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative bg-black/30 border-y border-surface-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Common <span className="text-gradient-gold">Questions</span></h2>
          <p className="text-gray-400">Everything you need to know about Prompt Studio.</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass border border-surface-border rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
              >
                <span className="text-white font-medium pr-8">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 text-gold-500"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-sm text-gray-400 leading-relaxed border-t border-surface-border pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
