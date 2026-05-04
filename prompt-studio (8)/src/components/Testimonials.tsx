import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Digital Artist',
    image: 'https://picsum.photos/seed/user4/200/200',
    text: 'These prompts completely changed my workflow. The cinematic lighting pack alone is worth ten times the price. Stunning results every single time.'
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Content Creator',
    image: 'https://picsum.photos/seed/user5/200/200',
    text: 'I used to spend hours trying to get the right moody aesthetic for my TikTok backgrounds. Now it takes me 30 seconds. Absolute game changer.'
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Brand Designer',
    image: 'https://picsum.photos/seed/user6/200/200',
    text: 'The luxury lifestyle prompts are incredibly detailed. They understand exactly how to manipulate the AI to get premium, realistic editorial shots.'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Creator <span className="text-gradient-gold">Stories</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">See what other artists, designers, and creators are saying about Prompt Studio.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl border border-surface-border relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-8">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border-2 border-surface-border" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="text-white font-medium text-sm">{testimonial.name}</h4>
                  <p className="text-gray-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
