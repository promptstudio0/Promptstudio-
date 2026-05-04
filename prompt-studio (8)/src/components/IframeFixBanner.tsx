import { useState, useEffect } from 'react';
import { AlertCircle, ExternalLink, X } from 'lucide-react';

export default function IframeFixBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if we are inside an iframe
    if (window.self !== window.top) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="bg-gradient-gold text-black text-xs md:text-sm px-4 py-2 flex items-center justify-between z-[100] relative font-medium">
      <div className="flex items-center gap-2 flex-grow justify-center">
        <AlertCircle className="w-4 h-4 flex-shrink-0" />
        <p className="text-center">
          <span className="font-bold">Login not working?</span> Google Sign-In is blocked inside this preview window. Please click the "Open in new tab" icon (↗) in the top right corner to log in and use Admin features!
        </p>
      </div>
      <button onClick={() => setShow(false)} className="text-black/60 hover:text-black ml-4">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
