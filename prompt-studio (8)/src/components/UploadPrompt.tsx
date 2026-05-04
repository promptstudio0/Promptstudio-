import { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Image as ImageIcon, Send, Sparkles } from 'lucide-react';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';

export default function UploadPrompt() {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Cinematic',
    image: '',
    promptText: '',
    settings: '',
    isPremium: false,
    price: 0
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    setLoading(true);
    setSuccess(false);

    try {
      const newPromptRef = doc(collection(db, 'prompts'));
      await setDoc(newPromptRef, {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        image: formData.image || 'https://picsum.photos/seed/prompt/800/800',
        promptText: formData.promptText,
        settings: formData.settings,
        authorId: currentUser.uid,
        isPremium: formData.isPremium,
        price: Number(formData.price),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setSuccess(true);
      setFormData({
        title: '', description: '', category: 'Cinematic', image: '',
        promptText: '', settings: '', isPremium: false, price: 0
      });
    } catch (error) {
      console.error("Error adding prompt: ", error);
      alert("Failed to upload prompt.");
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold mb-4">You must be logged in to upload prompts.</h2>
      </div>
    );
  }

  return (
    <section className="pt-32 pb-24 relative max-w-3xl mx-auto px-4">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 md:p-12 relative z-10"
      >
        <div className="mb-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gold-500/20 text-gold-500 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold font-display text-white mb-2">Upload New Prompt</h2>
          <p className="text-gray-400">Share your creative mastery with the world.</p>
        </div>

        {success && (
          <div className="mb-6 p-4 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-center font-medium">
            Prompt uploaded successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 block">Title</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full bg-black/50 border border-surface-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500/50 transition-colors"
                placeholder="e.g. Neon Cyberpunk City"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 block">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full bg-black/50 border border-surface-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500/50 transition-colors appearance-none"
              >
                <option>Cinematic</option>
                <option>Luxury Lifestyle</option>
                <option>Couple Editing</option>
                <option>Anime Style</option>
                <option>Car Backgrounds</option>
                <option>Dark Moody</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 block">Image URL (Preview)</label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({...formData, image: e.target.value})}
              className="w-full bg-black/50 border border-surface-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500/50 transition-colors"
              placeholder="https://images.unsplash.com/..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 block">Prompt Text</label>
            <textarea
              required
              rows={4}
              value={formData.promptText}
              onChange={(e) => setFormData({...formData, promptText: e.target.value})}
              className="w-full bg-black/50 border border-surface-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500/50 transition-colors"
              placeholder="Enter the exact prompt to generate the image..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 block">Ideal Settings (e.g. Aspect Ratio, Midjourney --v 6.0)</label>
            <input
              type="text"
              value={formData.settings}
              onChange={(e) => setFormData({...formData, settings: e.target.value})}
              className="w-full bg-black/50 border border-surface-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500/50 transition-colors"
              placeholder="--ar 16:9 --style raw --v 6.0"
            />
          </div>

          <div className="p-4 rounded-xl border border-gold-500/30 bg-gold-500/5 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gold-400">Premium Prompt?</label>
              <input 
                type="checkbox" 
                checked={formData.isPremium}
                onChange={(e) => setFormData({...formData, isPremium: e.target.checked})}
                className="w-5 h-5 accent-gold-500 rounded focus:ring-gold-500 bg-black/50 border-surface-border"
              />
            </div>
            {formData.isPremium && (
              <div className="space-y-2 pt-2 border-t border-gold-500/20">
                <label className="text-sm font-medium text-gray-300 block">Price (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                  className="w-full bg-black/50 border border-surface-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500/50 transition-colors"
                  placeholder="99"
                />
              </div>
            )}
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full py-4 text-lg mt-6"
          >
            {loading ? 'Uploading...' : 'Publish Prompt'}
            <Send className="w-5 h-5 ml-2" />
          </button>
        </form>
      </motion.div>
    </section>
  );
}
