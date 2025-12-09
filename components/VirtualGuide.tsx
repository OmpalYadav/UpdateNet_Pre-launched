import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, MessageSquare, Play, SkipForward } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface TourStep {
  id: string; // DOM ID to scroll to
  message: string;
  alignment: 'left' | 'right' | 'center';
}

const tourSteps: TourStep[] = [
  { id: 'hero', message: "Hi! I'm RUHU. Welcome to Update-Net! This is your hub for verified future tech.", alignment: 'left' },
  { id: 'features', message: "Check out our 3D interactive features! Hover over them to see the magic.", alignment: 'left' },
  { id: 'mission', message: "Our core mission: Making quality information accessible to everyone, everywhere.", alignment: 'right' },
  { id: 'stats', message: "We're growing fast! Over 10k users have already joined the beta.", alignment: 'left' },
];

export const VirtualGuide: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isTourActive, setIsTourActive] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [greetingMessage, setGreetingMessage] = useState("Hi! I'm RUHU. Welcome to Update-Net! This is your hub for verified future tech.");
  
  const location = useLocation();
  const navigate = useNavigate();

  // Update greeting based on page
  useEffect(() => {
    switch (location.pathname) {
      case '/hiring':
        setGreetingMessage("Looking for a career? I can help you find the perfect role!");
        break;
      case '/contact':
        setGreetingMessage("Need assistance or want to say hello? Our team is just a message away.");
        break;
      case '/roadmap':
        setGreetingMessage("Curious about our future? Here is our roadmap to 2026!");
        break;
      case '/blog':
        setGreetingMessage("Dive into our latest insights and tech analysis.");
        break;
      case '/faq':
        setGreetingMessage("Have questions? I bet the answers are right here.");
        break;
      case '/why-us':
        setGreetingMessage("Discover what makes Update-Net the trusted choice.");
        break;
      default:
        setGreetingMessage("Hi! I'm RUHU. Welcome to Update-Net! This is your hub for verified future tech.");
    }
  }, [location.pathname]);

  // Initial greeting delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleStartTour = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
         startTourLogic();
      }, 500);
    } else {
      startTourLogic();
    }
  };

  const startTourLogic = () => {
    setIsTourActive(true);
    setCurrentStep(0);
    scrollToStep(0);
  };

  const scrollToStep = (index: number) => {
    const step = tourSteps[index];
    if (!step) return;
    
    const element = document.getElementById(step.id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      scrollToStep(nextStep);
    } else {
      endTour();
    }
  };

  const endTour = () => {
    setIsTourActive(false);
    setCurrentStep(0);
    // Reset to page context message
    const path = window.location.hash.replace('#', '') || '/';
    // Small hack to re-trigger the switch case logic effectively or just let the effect handle it
    // but effect only runs on pathname change. We'll leave it as is, or reset manually if needed.
  };

  const closeGuide = () => {
    setIsOpen(false);
    endTour();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      <div className="pointer-events-auto flex flex-col items-end">
        
        {/* Message Bubble */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20, originX: 1, originY: 1 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="mb-4 bg-white rounded-2xl shadow-2xl p-5 max-w-xs border border-indigo-100 relative mr-4"
            >
               {/* Arrow */}
               <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white transform rotate-45 border-r border-b border-indigo-100"></div>

               <button 
                 onClick={closeGuide}
                 className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"
               >
                 <X className="w-4 h-4" />
               </button>

               <div className="pr-4">
                 <h4 className="text-indigo-600 font-bold text-sm mb-1 flex items-center gap-1">
                   {isTourActive ? `Step ${currentStep + 1}/${tourSteps.length}` : 'RUHU'}
                 </h4>
                 <p className="text-slate-700 text-sm leading-relaxed">
                   {isTourActive ? tourSteps[currentStep].message : greetingMessage}
                 </p>
               </div>

               <div className="mt-4 flex gap-2">
                 {isTourActive ? (
                   <>
                     <button 
                       onClick={endTour}
                       className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-700 bg-slate-100 rounded-lg transition-colors flex items-center gap-1"
                     >
                       <SkipForward className="w-3 h-3" /> Stop
                     </button>
                     <button 
                       onClick={handleNext}
                       className="px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors flex items-center gap-1 ml-auto"
                     >
                       {currentStep === tourSteps.length - 1 ? 'Finish' : 'Next'} <ChevronRight className="w-3 h-3" />
                     </button>
                   </>
                 ) : (
                   <button 
                     onClick={handleStartTour}
                     className="w-full px-3 py-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                   >
                     <Play className="w-3 h-3" /> Start Home Tour
                   </button>
                 )}
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mascot Character (RUHU) */}
        <motion.div
          className="relative cursor-pointer group w-20 h-20"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>

          {/* SVG Character */}
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl">
             {/* Body */}
             <path d="M30 65 Q50 85 70 65 L 65 90 L 35 90 Z" fill="#4F46E5" />
             
             {/* Head Container */}
             <g>
               <rect x="20" y="20" width="60" height="50" rx="15" fill="url(#grad1)" stroke="#312E81" strokeWidth="2" />
               
               {/* Screen/Face */}
               <rect x="25" y="25" width="50" height="40" rx="10" fill="#1E1B4B" />
               
               {/* Eyes */}
               <motion.g animate={{ scaleY: [1, 0.1, 1] }} transition={{ repeat: Infinity, delay: 2, duration: 3, repeatDelay: 3 }}>
                 <circle cx="40" cy="45" r="5" fill="#4ADE80" className="shadow-[0_0_10px_#4ADE80]" />
                 <circle cx="60" cy="45" r="5" fill="#4ADE80" className="shadow-[0_0_10px_#4ADE80]" />
               </motion.g>

               {/* Mouth */}
               <motion.path 
                 d="M 40 55 Q 50 60 60 55" 
                 stroke="#4ADE80" 
                 strokeWidth="2" 
                 fill="none" 
                 animate={{ d: isHovered || isTourActive ? "M 40 55 Q 50 65 60 55" : "M 40 55 Q 50 60 60 55" }}
               />

               {/* Antenna */}
               <line x1="50" y1="20" x2="50" y2="5" stroke="#4F46E5" strokeWidth="3" />
               <circle cx="50" cy="5" r="4" fill="#F472B6">
                 <animate attributeName="opacity" values="1;0.5;1" dur="1s" repeatCount="indefinite" />
               </circle>
             </g>

             <defs>
               <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                 <stop offset="0%" style={{ stopColor: '#818CF8', stopOpacity: 1 }} />
                 <stop offset="100%" style={{ stopColor: '#4F46E5', stopOpacity: 1 }} />
               </linearGradient>
             </defs>
          </svg>
        </motion.div>

      </div>
    </div>
  );
};