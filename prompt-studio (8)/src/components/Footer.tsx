import { Sparkles, Twitter, Instagram, Diamond } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-surface-border pt-16 pb-8 bg-black relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-gold-500" />
              <span className="font-display font-bold text-2xl tracking-wide">
                Prompt <span className="text-gradient-gold">Studio</span>
              </span>
            </a>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              Premium AI photo editing prompts to help you create viral cinematic edits instantly. Elevate your visual content with our luxury prompt library.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-gold-500 hover:border-gold-500/50 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-gold-500 hover:border-gold-500/50 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Marketplace</h4>
            <ul className="space-y-3">
              <li><a href="#categories" className="text-gray-400 hover:text-gold-500 transition-colors">Categories</a></li>
              <li><a href="#free" className="text-gray-400 hover:text-gold-500 transition-colors">Free Prompts</a></li>
              <li><a href="#premium" className="text-gray-400 hover:text-gold-500 transition-colors flex items-center gap-2">Premium Packs <Diamond className="w-3 h-3 text-gold-500" /></a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-surface-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Prompt Studio. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Designed for premium creators <Sparkles className="w-3 h-3 text-gold-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
