import { useEffect } from 'react';

export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Skip if typing in input, textarea, or contenteditable element
      const activeElement = document.activeElement;
      const isTyping = activeElement && (
        activeElement.tagName === 'INPUT' ||
        activeElement.tagName === 'TEXTAREA' ||
        activeElement.isContentEditable
      );

      if (isTyping && event.key !== 'Escape') {
        return;
      }

      Object.entries(shortcuts).forEach(([key, handler]) => {
        const keys = key.split('+');
        const lastKey = keys[keys.length - 1].toLowerCase();
        const eventKey = event.key.toLowerCase();

        const hasModifiers = keys.length > 1;
        let modifiersMatch = true;

        if (hasModifiers) {
          const modifiers = keys.slice(0, -1);
          modifiersMatch = modifiers.every(modifier => {
            switch (modifier.toLowerCase()) {
              case 'ctrl':
                return event.ctrlKey;
              case 'alt':
                return event.altKey;
              case 'shift':
                return event.shiftKey;
              case 'meta':
                return event.metaKey;
              default:
                return false;
            }
          });
        }

        if (eventKey === lastKey && modifiersMatch) {
          event.preventDefault();
          handler(event);
        }
      });
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
};