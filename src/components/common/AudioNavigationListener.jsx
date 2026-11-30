import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import narrator from '../../utils/speechSynthesizer';

/**
 * AudioNavigationListener
 * Ensures that any active speech narration or synthesis stops immediately
 * whenever the user navigates between routes, preventing overlapping voices.
 */
export const AudioNavigationListener = () => {
  const location = useLocation();

  useEffect(() => {
    narrator.stop();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, [location.pathname, location.search]);

  return null;
};

export default AudioNavigationListener;
