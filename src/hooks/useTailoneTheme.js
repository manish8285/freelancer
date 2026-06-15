import { useEffect } from 'react';

function useTailoneTheme() {
  useEffect(() => {
    if (window.initTailoneTheme) {
      return window.initTailoneTheme();
    }
  }, []);
}

export default useTailoneTheme;
