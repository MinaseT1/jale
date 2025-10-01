"use client";

import { useEffect } from 'react';

export function AccessibilityEnhancements() {
  useEffect(() => {
    // Add skip to main content link
    const addSkipLink = () => {
      const skipLink = document.createElement('a');
      skipLink.href = '#main-content';
      skipLink.textContent = 'Skip to main content';
      skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded';
      skipLink.style.position = 'absolute';
      skipLink.style.top = '-40px';
      skipLink.style.left = '6px';
      skipLink.style.transition = 'top 0.3s';
      
      skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
      });
      
      skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
      });
      
      document.body.insertBefore(skipLink, document.body.firstChild);
    };

    // Add main content landmark
    const addMainLandmark = () => {
      const main = document.querySelector('main');
      if (!main) {
        const mainElement = document.createElement('main');
        mainElement.id = 'main-content';
        mainElement.setAttribute('role', 'main');
        
        // Find the content area and wrap it
        const content = document.querySelector('body > div');
        if (content && content.parentNode) {
          content.parentNode.insertBefore(mainElement, content);
          mainElement.appendChild(content);
        }
      } else {
        main.id = 'main-content';
        main.setAttribute('role', 'main');
      }
    };

    // Enhance focus management
    const enhanceFocusManagement = () => {
      // Add focus-visible polyfill behavior
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          document.body.classList.add('keyboard-navigation');
        }
      });

      document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
      });

      // Add focus trap for modals (if any)
      const trapFocus = (element: HTMLElement) => {
        const focusableElements = element.querySelectorAll(
          'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
        );
        const firstFocusableElement = focusableElements[0] as HTMLElement;
        const lastFocusableElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        element.addEventListener('keydown', (e) => {
          if (e.key === 'Tab') {
            if (e.shiftKey) {
              if (document.activeElement === firstFocusableElement) {
                lastFocusableElement.focus();
                e.preventDefault();
              }
            } else {
              if (document.activeElement === lastFocusableElement) {
                firstFocusableElement.focus();
                e.preventDefault();
              }
            }
          }
        });
      };

      // Apply focus trap to any modal elements
      const modals = document.querySelectorAll('[role="dialog"], .modal');
      modals.forEach(modal => trapFocus(modal as HTMLElement));
    };

    // Add ARIA labels where missing
    const enhanceAriaLabels = () => {
      // Add aria-label to buttons without text content
      const buttons = document.querySelectorAll('button:not([aria-label]):not([aria-labelledby])');
      buttons.forEach(button => {
        if (!button.textContent?.trim()) {
          const icon = button.querySelector('svg, i, .icon');
          if (icon) {
            button.setAttribute('aria-label', 'Button');
          }
        }
      });

      // Add aria-label to links without text content
      const links = document.querySelectorAll('a:not([aria-label]):not([aria-labelledby])');
      links.forEach(link => {
        if (!link.textContent?.trim()) {
          const icon = link.querySelector('svg, i, .icon');
          if (icon) {
            link.setAttribute('aria-label', 'Link');
          }
        }
      });
    };

    // Initialize accessibility enhancements
    addSkipLink();
    addMainLandmark();
    enhanceFocusManagement();
    enhanceAriaLabels();

    // Add CSS for keyboard navigation
    const style = document.createElement('style');
    style.textContent = `
      .keyboard-navigation *:focus {
        outline: 2px solid #3b82f6 !important;
        outline-offset: 2px !important;
      }
      
      .sr-only {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        padding: 0 !important;
        margin: -1px !important;
        overflow: hidden !important;
        clip: rect(0, 0, 0, 0) !important;
        white-space: nowrap !important;
        border: 0 !important;
      }
      
      .focus\\:not-sr-only:focus {
        position: static !important;
        width: auto !important;
        height: auto !important;
        padding: 0.5rem 1rem !important;
        margin: 0 !important;
        overflow: visible !important;
        clip: auto !important;
        white-space: normal !important;
      }
    `;
    document.head.appendChild(style);

  }, []);

  return null; // This component doesn't render anything
}