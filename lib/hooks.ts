import { useEffect } from 'react';
import { APP_CONFIG } from './config';

export const useSeo = (title: string, description?: string) => {
  useEffect(() => {
    // Update Title
    document.title = `${title} | ${APP_CONFIG.name}`;

    // Update Meta Description
    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      } else {
        const meta = document.createElement('meta');
        meta.name = "description";
        meta.content = description;
        document.head.appendChild(meta);
      }
    }
  }, [title, description]);
};