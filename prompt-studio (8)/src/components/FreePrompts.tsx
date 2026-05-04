import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Sparkles, Trash2, X, Copy, Check } from 'lucide-react';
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
}

const staticPrompts: Prompt[] = [
  {
    id: 'static-1',
    title: 'Neon Cyberpunk Flow',
    image: 'https://picsum.photos/seed/neon/600/600',
    category: 'Cyberpunk',
    isPremium: false,
    authorId: 'system',
    promptText: 'A highly detailed cyberpunk street scene at night, neon lights reflecting on wet pavement, cinematic lighting, 8k resolution, photorealistic.',
    settings: '--ar 16:9 --v 6.0'
  },
  {
    id: 'static-2',
    title: 'Ethereal Forest Portrait',
    image: 'https://picsum.photos/seed/forest/600/600',
    category: 'Nature',
    isPremium: false,
    authorId: 'system',
    promptText: 'Close up portrait of a mystical elven creature in a glowing ethereal forest, soft sunlight filtering through leaves, volumetric lighting, magical atmosphere.',
    settings: '--ar 4:5 --style raw --v 6.0'
  },
  {
    id: 'static-3',
    title: 'Vintage Film Simulation',
    image: 'https://picsum.photos/seed/vintage/600/600',
    category: 'Vintage',
    isPremium: false,
    authorId: 'system',
    promptText: 'A 1970s style photograph of a classic car on a desert highway, shot on Kodak Portra 400, grainy texture, warm vintage colors, light leaks.',
    settings: '--ar 3:2 --stylize 250 --v 6.0'
  }
];

export default function FreePrompts() {
  const [prompts, setPrompts] = useState<Prompt[]>(staticPrompts);
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [copied, setCopied] = useState(false);
  const { currentUser } = useAuth();
  const isAdmin = currentUser?.email === 'artistkj@gmail.com';
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q')?.toLowerCase() || '';

  const fetchPrompts = async () => {
    try {
      const q = query(collection(db, 'prompts'), where('isPremium', '==', false));
      const querySnapshot = await getDocs(q);
      const fetchedPrompts: Prompt[] = [];
      querySnapshot.forEach((doc) => {
        fetchedPrompts.push({ id: doc.id, ...doc.data() } as Prompt);
      });
      // Combine static and dynamic
      setPrompts([...fetchedPrompts, ...staticPrompts]);
    } catch (error) {
      console.error("Error fetching prompts: ", error);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this prompt?")) {
      try {
        await deleteDoc(doc(db, 'prompts', id));
        fetchPrompts();
      } catch (error) {
        console.error("Error deleting prompt:", error);
      }
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const filteredPrompts = prompts.filter(prompt => {
    if (!searchQuery) return true;
    const titleMatch = prompt.title.toLowerCase().includes(searchQuery);
    const categoryMatch = prompt.category.toLowerCase().includes(searchQuery);
    const textMatch = prompt.promptText?.toLowerCase().includes(searchQuery);
    return titleMatch || categoryMatch || textMatch;
  });

  return (
    <section id="free" className="py-24 relative bg-black/50 border-y border-surface-border">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Community <span className="text-gradient-gold">Uploads</span></h2>
            <p className="text-gray-400 max-w-xl">Explore incredible free prompts uploaded by our community of creators.</p>
          </div>
        </motion.div>

        {filteredPrompts.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            {searchQuery ? `No free prompts found matching "${searchQuery}".` : "No free prompts available yet. Be the first to upload one!"}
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
                className="glass-card overflow-hidden group relative flex flex-col"
              >
                {isAdmin && prompt.authorId !== 'system' && (
                  <button 
                    onClick={() => handleDelete(prompt.id)}
                    className="absolute top-4 right-4 z-20 bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white p-2 rounded-full transition-colors backdrop-blur-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <div 
                  className="relative aspect-square overflow-hidden cursor-pointer"
                  onClick={() => setSelectedPrompt(prompt)}
                >
                  <img 
                    src={prompt.image} 
                    alt={prompt.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-gold-500" />
                    <span className="text-xs font-medium">Free</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs px-2 py-1 rounded-md bg-surface text-gray-400 border border-surface-border">
                      {prompt.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-gold-500 transition-colors flex-grow">{prompt.title}</h3>
                  <button 
                    onClick={() => setSelectedPrompt(prompt)}
                    className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium flex items-center justify-center gap-2 transition-all mt-auto"
                  >
                    <Download className="w-4 h-4" />
                    Get Prompt
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Prompt Modal */}
      <AnimatePresence>
        {selectedPrompt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setSelectedPrompt(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-[#111] border border-surface-border rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedPrompt(null)}
                className="absolute top-4 right-4 z-20 bg-black/50 text-gray-400 hover:text-white p-2 rounded-full transition-colors backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={selectedPrompt.image} 
                  alt={selectedPrompt.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto max-h-[90vh] md:max-h-full">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 rounded-md bg-gold-500/10 text-gold-400 border border-gold-500/20 uppercase tracking-widest">
                    {selectedPrompt.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-display text-white mb-6">{selectedPrompt.title}</h3>
                
                <div className="space-y-6 flex-grow">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-400">Prompt Text</label>
                      <button 
                        onClick={() => handleCopy(selectedPrompt.promptText || '')}
                        className="text-xs text-gold-400 hover:text-gold-300 flex items-center gap-1"
                      >
                        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {copied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <div className="p-4 rounded-xl bg-black/50 border border-surface-border text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                      {selectedPrompt.promptText || "No prompt text provided for this item."}
                    </div>
                  </div>
                  
                  {selectedPrompt.settings && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-400">Settings / Parameters</label>
                      </div>
                      <div className="p-3 rounded-lg bg-surface border border-surface-border text-gold-200 text-sm font-mono">
                        {selectedPrompt.settings}
                      </div>
                    </div>
                  )}
                </div>
                
                <button 
                  onClick={() => handleCopy(selectedPrompt.promptText || '')}
                  className="btn-primary w-full mt-8 py-3"
                >
                  {copied ? 'Copied to Clipboard!' : 'Copy Prompt'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
