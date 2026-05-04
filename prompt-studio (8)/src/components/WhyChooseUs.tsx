import { motion } from 'motion/react';
import { Target, Zap, DownloadCloud, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'High-Quality Results',
    description: 'Every prompt is meticulously tested across multiple AI models to ensure stunning, predictable outputs.'
  },
  {
    icon: Zap,
    title: 'Viral Trending Styles',
    description: 'We constantly update our library with the latest aesthetic trends seen on TikTok and Instagram.'
  },
  {
    icon: DownloadCloud,
    title: 'Instant Download',
    description: 'Get immediate access to your prompts and parameters right after purchase. No waiting around.'
  },
  {
    icon: Smartphone,
    title: 'Mobile Friendly Works',
    description: 'Easily copy and paste prompts directly from your phone into your favorite AI generation app.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative bg-black/50 border-t border-surface-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Engineered For <br />
              <span className="text-gradient-gold">Perfection</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-lg">
              Stop wasting hours trying to find the perfect words. Our expertly crafted prompts give you gallery-quality images on the first try, saving you time and credits.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-4">
                <img className="w-12 h-12 rounded-full border-2 border-black object-cover" src="https://picsum.photos/seed/user1/200/200" alt="User" referrerPolicy="no-referrer" />
                <img className="w-12 h-12 rounded-full border-2 border-black object-cover" src="https://picsum.photos/seed/user2/200/200" alt="User" referrerPolicy="no-referrer" />
                <img className="w-12 h-12 rounded-full border-2 border-black object-cover" src="https://picsum.photos/seed/user3/200/200" alt="User" referrerPolicy="no-referrer" />
                <div className="w-12 h-12 rounded-full border-2 border-black bg-surface flex items-center justify-center text-xs font-bold text-gold-500">
                  +10k
                </div>
              </div>
              <p className="text-sm text-gray-400 font-medium">Trusted by creators worldwide</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                 key={index}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: index * 0.1 }}
                 className="glass-card p-8"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-500/30 to-gold-700/10 border border-gold-500/40 shadow-[0_0_20px_rgba(212,175,55,0.2)] flex items-center justify-center mb-6 text-gold-300">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
