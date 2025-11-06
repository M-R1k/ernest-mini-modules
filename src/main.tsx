import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Initialize theme: use saved preference or system setting
try {
  const media = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
  const saved = localStorage.getItem('theme');
  const prefersDark = media ? media.matches : false;
  const isDark = saved === 'dark' || ((saved === 'system' || saved == null) && prefersDark);
  document.documentElement.classList.toggle('dark', isDark);
  const onChange = (e: MediaQueryListEvent | { matches: boolean }) => {
    const current = localStorage.getItem('theme');
    if (!current || current === 'system') {
      document.documentElement.classList.toggle('dark', e.matches);
    }
  };
  if (media) {
    if (media.addEventListener) {
      media.addEventListener('change', onChange as (e: MediaQueryListEvent) => void);
    } else if ((media as any).addListener) {
      (media as any).addListener(onChange as any);
    }
  }
} catch (_) {
  // no-op
}

createRoot(document.getElementById("root")!).render(<App />);
