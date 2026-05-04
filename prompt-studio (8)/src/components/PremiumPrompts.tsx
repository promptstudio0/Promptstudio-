import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Diamond, Sparkles, Star, AlertCircle, X, Download } from 'lucide-react';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { useSearchParams } from 'react-router-dom';

interface Prompt {
  id: string;
  title: string;
  image: string;
  category: string;
  isPremium: boolean;
  authorId: string;
  promptText?: string;
  settings?: string;
  price?: number;
}

const plans = [
  {
    id: 1,
    name: 'Single Prompt',
    price: '₹99',
    description: 'Perfect for a single project or specific style.',
    icon: Star,
    features: [
      '1 Premium Prompt',
      'High-Resolution Settings',
      'Step-by-step Guide',
      'Lifetime Access'
    ],
    popular: false,
    buttonText: 'Buy Single',
    buttonClass: 'btn-secondary w-full'
  },
  {
    id: 2,
    name: 'Bundle Pack',
    price: '₹299',
    description: 'Our most popular collection of viral aesthetic prompts.',
    icon: Diamond,
    features: [
      '5 Premium Prompts',
      'Advanced Lighting Settings',
      'Commercial Usage Rights',
      'Priority Email Support'
    ],
    popular: true,
    buttonText: 'Get Bundle',
    buttonClass: 'btn-primary w-full'
  },
  {
    id: 3,
    name: 'VIP Access',
    price: '₹499',
    period: '/mo',
    description: 'For professional creators needing constant fresh content.',
    icon: Sparkles,
    features: [
      'All Current Prompts',
      'New Prompts Weekly',
      'Private Discord Community',
      'Custom Prompt Requests',
      'Agency Usage Rights'
    ],
    popular: false,
    buttonText: 'Subscribe VIP',
    buttonClass: 'btn-secondary w-full'
  }
];

export default function PremiumPrompts() {
  const [showModal, setShowModal] = useState(false);
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const { currentUser } = useAuth();
  const isAdmin = currentUser?.email === 'artistkj@gmail.com';
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q')?.toLowerCase() || '';

  const handleBuyClick = () => {
    setShowModal(true);
  };

  const fetchPrompts = async () => {
    try {
      const q = query(collection(db, 'prompts'), where('isPremium', '==', true));
      const querySnapshot = await getDocs(q);
      const fetchedPrompts: Prompt[] = [];
      querySnapshot.forEach((doc) => {
        fetchedPrompts.push({ id: doc.id, ...doc.data() } as Prompt);
      });
      setPrompts(fetchedPrompts);
    } catch (error) {
      console.error("Error fetching premium prompts: ", error);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  const filteredPrompts = prompts.filter(prompt => {
    if (!searchQuery) return true;
    const titleMatch = prompt.title.toLowerCase().includes(searchQuery);
    const categoryMatch = prompt.category.toLowerCase().includes(searchQuery);
    // For premium prompts, only filter based on title and category as requested
    return titleMatch || categoryMatch;
  });

  return (
    <section id="premium" className="py-24 relative">
      <div className="absolute left-0 bottom-0 w-[800px] h-[800px] bg-gold-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4 border-gold-500/30 text-gold-400 text-sm font-medium">
            <Diamond className="w-4 h-4" /> Elite Tier
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Unlock Premium <span className="text-gradient-gold">Mastery</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Get exclusive access to our highest-performing, perfectly engineered prompts that guarantee cinematic results every time.</p>
        </motion.div>

        {/* Premium Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-24">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative glass rounded-3xl p-8 flex flex-col ${
                plan.popular ? 'border-gold-500/50 shadow-[0_0_30px_rgba(212,175,55,0.15)] md:-mt-4 md:mb-4' : 'border-surface-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-gradient-gold text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${plan.popular ? 'bg-gold-500/20 text-gold-500' : 'glass text-gray-400'}`}>
                  <plan.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-semibold text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-400 h-10">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.period && <span className="text-gray-500">{plan.period}</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-gold-500" />
                    </div>
                    <span className="text-sm text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button onClick={handleBuyClick} className={plan.buttonClass}>
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Premium Prompts Display */}
        {prompts.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">Exclusive <span className="text-gradient-gold">Releases</span></h3>
            
            {filteredPrompts.length === 0 ? (
              <div className="text-center py-10 text-gray-500 border border-surface-border rounded-2xl bg-black/20">
                No premium prompts found matching "{searchQuery}".
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filteredPrompts.map((prompt, index) => (
                  <motion.div
                    key={prompt.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card overflow-hidden group relative flex flex-col border-gold-500/20"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img 
                        src={prompt.image} 
                        alt={prompt.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-gold-500/20 border border-gold-500/50 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                        <Diamond className="w-3 h-3 text-gold-500" />
                        <span className="text-xs font-bold text-gold-400">Premium</span>
                      </div>
                      {prompt.price && (
                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                          <span className="text-sm font-bold text-white">₹{prompt.price}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs px-2 py-1 rounded-md bg-gold-500/10 text-gold-400 border border-gold-500/20">
                          {prompt.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-gold-500 transition-colors flex-grow">{prompt.title}</h3>
                      <button 
                        onClick={handleBuyClick}
                        className="w-full py-3 rounded-xl bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 text-gold-400 font-medium flex items-center justify-center gap-2 transition-all mt-auto"
                      >
                        <AlertCircle className="w-4 h-4" />
                        Unlock Now
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-[#111] border border-surface-border rounded-3xl p-8 shadow-2xl z-10"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-16 h-16 rounded-full bg-gold-500/20 text-gold-500 flex items-center justify-center mb-6 mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>
              
              <h3 className="text-2xl font-bold text-white text-center mb-2">Payment Integration Pending</h3>
              <p className="text-gray-400 text-center mb-8">
                The payment gateway has not been hooked up yet. Once a payment provider (like Razorpay or Stripe) is integrated, this will proceed to checkout!
              </p>
              
              <button 
                onClick={() => setShowModal(false)}
                className="btn-primary w-full"
              >
                Got it, thanks!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
