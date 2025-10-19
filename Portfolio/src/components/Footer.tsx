import { Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-8 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-sm">
            &copy; 2025 Albasith. All rights reserved.
          </p>
          <p className="text-neutral-500 text-sm">
            Built with React + Tailwind CSS
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/username"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-orange-500 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/albasithabs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-orange-500 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://threads.net/@ingfo.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-orange-500 transition-colors"
              aria-label="Threads"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.055 7.164 1.43 1.781 3.631 2.695 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 013.02.142l-.126 1.974c-.738-.152-1.533-.228-2.363-.228-.97.055-1.8.344-2.335.817-.464.41-.697.979-.656 1.605.027.422.23.797.588 1.087.437.355 1.077.546 1.798.534 1.095-.058 1.961-.547 2.577-1.453.537-.79.833-1.94.833-3.233v-.931c-2.742-.615-5.344.208-6.97 2.205l-1.477-1.3c1.97-2.42 5.082-3.455 8.45-2.8.146-.032.298-.048.452-.048h.05c1.525.02 2.865.578 3.78 1.574.88.958 1.42 2.31 1.545 3.89.06.75.03 1.496-.09 2.216.376.515.71 1.096.986 1.74 1.085 2.53.66 5.345-1.18 7.294-1.708 1.81-3.926 2.656-6.987 2.677z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
