import { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { LogIn, LogOut } from 'lucide-react';

export default function Login() {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      console.error("Login failed:", error);
      alert("Login failed! If you are using this inside an iframe, please click the top right icon to open the app in a new tab and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    auth.signOut();
  };

  if (currentUser) {
    const isAdmin = currentUser.email === 'artistkj@gmail.com';
    return (
      <div className="flex items-center gap-3 bg-surface border border-surface-border py-1.5 px-3 rounded-full">
        <div className="flex items-center gap-2">
          {currentUser.photoURL ? (
            <img src={currentUser.photoURL} alt="Profile" className="w-7 h-7 rounded-full border border-gold-500/50" referrerPolicy="no-referrer" />
          ) : (
            <div className="w-7 h-7 rounded-full bg-gold-500/20 border border-gold-500/50 flex items-center justify-center text-xs font-bold text-gold-500">
              {currentUser.email?.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="hidden md:flex flex-col items-start leading-[1.1]">
            <span className="text-sm font-medium text-gray-200">{currentUser.displayName?.split(' ')[0] || 'Creator'}</span>
            {isAdmin && <span className="text-[9px] text-red-400 font-bold uppercase tracking-wider">Admin VIP</span>}
          </div>
        </div>
        <div className="w-[1px] h-4 bg-surface-border mx-1"></div>
        <button 
          onClick={handleSignOut} 
          className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10 flex items-center justify-center group"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4 group-hover:text-red-400 transition-colors" />
        </button>
      </div>
    );
  }

  return (
    <button 
      onClick={handleGoogleLogin} 
      disabled={loading}
      className="btn-secondary py-2 px-5 text-sm whitespace-nowrap flex items-center"
    >
      <LogIn className="w-4 h-4 mr-2" />
      {loading ? 'Connecting...' : 'Creator Login'}
    </button>
  );
}
