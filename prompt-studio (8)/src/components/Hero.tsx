import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/10 blur-[150px] rounded-full pointer-events-none" />
      
      {/* Ambient particles (simplified) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-gold-500/20 w-2 h-2 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: Math.random() * 0.5 + 0.1
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              opacity: [null, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col lg:flex-row items-center gap-16">
        
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border-gold-500/20"
          >
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span className="text-sm font-medium text-gold-300">The Ultimate AI Prompt Library</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1]"
          >
            Premium AI Photo <br className="hidden md:block"/>
            <span className="text-gradient-gold">Editing Prompts</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            Download free and premium prompts to create viral cinematic edits instantly. Unlock your creative potential with our luxury styles.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a href="#premium" className="btn-primary w-full sm:w-auto">
              Get Premium Pack
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
            <a href="#free" className="btn-secondary w-full sm:w-auto">
              <Download className="w-4 h-4 mr-2" />
              Explore Free Prompts
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500 font-medium"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Instant Access
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-500" /> Viral Styles
            </div>
          </motion.div>
        </div>

        {/* Hero Visuals */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full max-w-lg lg:max-w-none relative"
        >
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass p-2 border-gold-500/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://picsum.photos/seed/hero/800/1000" 
              alt="Premium Cinematic Aesthetic" 
              className="w-full h-full object-cover rounded-2xl"
              referrerPolicy="no-referrer"
            />
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-8 -left-6 glass px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-2xl"
            >
               <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                 <Sparkles className="w-5 h-5 text-black" />
               </div>
               <div>
                 <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Style</p>
                 <p className="text-sm font-semibold text-white">Cinematic</p>
               </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-12 -right-6 glass px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-2xl"
            >
               <div>
                 <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Quality</p>
                 <p className="text-sm font-semibold text-white text-right">8K UHD</p>
               </div>
               <div className="w-10 h-10 rounded-full bg-black border border-gold-500/30 flex items-center justify-center">
                 <Download className="w-4 h-4 text-gold-500" />
               </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
