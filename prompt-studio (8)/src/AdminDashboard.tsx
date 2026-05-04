import { useState, useEffect } from 'react';
import { collection, query, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from './lib/firebase';
import { useAuth } from './contexts/AuthContext';
import { Trash2, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

interface Prompt {
  id: string;
  title: string;
  image: string;
  category: string;
  isPremium: boolean;
  authorId: string;
}

export default function AdminDashboard() {
  const { currentUser } = useAuth();
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const isAdmin = currentUser?.email === 'artistkj@gmail.com';

  const fetchPrompts = async () => {
    try {
      const q = query(collection(db, 'prompts'));
      const querySnapshot = await getDocs(q);
      const fetchedPrompts: Prompt[] = [];
      querySnapshot.forEach((document) => {
        fetchedPrompts.push({ id: document.id, ...document.data() } as Prompt);
      });
      setPrompts(fetchedPrompts);
    } catch (error) {
      console.error("Error fetching prompts: ", error);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchPrompts();
    }
  }, [isAdmin]);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to permanently delete this prompt?")) {
      try {
        await deleteDoc(doc(db, 'prompts', id));
        fetchPrompts();
      } catch (error) {
        console.error("Error deleting prompt:", error);
      }
    }
  };

  if (!currentUser) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Please log in to access the Dashboard.</h2>
        <p className="text-gray-400 max-w-md mx-auto">
          ⚠️ Note: If login is not working, it is because of iframe security. 
          Please click the "Open in New Tab" icon (arrow pointing out of a box in the top right corner) 
          and try logging in from the new tab.
        </p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="pt-32 pb-24 flex flex-col items-center justify-center">
        <ShieldAlert className="w-16 h-16 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
        <p className="text-gray-400">Your account ({currentUser.email}) does not have admin privileges.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-display">Admin Dashboard</h1>
          <p className="text-gray-400 mt-2">Manage all uploaded prompts.</p>
        </div>
      </div>

      <div className="bg-surface border border-surface-border rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-surface-border">
            <tr>
              <th className="px-6 py-4 text-sm font-medium text-gray-300">Image</th>
              <th className="px-6 py-4 text-sm font-medium text-gray-300">Title</th>
              <th className="px-6 py-4 text-sm font-medium text-gray-300">Category</th>
              <th className="px-6 py-4 text-sm font-medium text-gray-300">Type</th>
              <th className="px-6 py-4 text-sm font-medium text-gray-300 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-border">
            {prompts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">No prompts found in the database.</td>
              </tr>
            ) : (
              prompts.map((prompt) => (
                <motion.tr 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  key={prompt.id} 
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <img src={prompt.image} alt="" className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                  </td>
                  <td className="px-6 py-4 font-medium text-white">{prompt.title}</td>
                  <td className="px-6 py-4 text-gray-400">{prompt.category}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full border ${prompt.isPremium ? 'border-gold-500/50 text-gold-400 bg-gold-500/10' : 'border-gray-500/50 text-gray-400 bg-gray-500/10'}`}>
                      {prompt.isPremium ? 'Premium' : 'Free'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleDelete(prompt.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
