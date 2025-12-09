import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  { question: "What is Update-Net?", answer: "Update-Net is a comprehensive platform for verified tech news, educational materials, and real-time market data." },
  { question: "When will Update-Net launch?", answer: "We are currently in Beta. The full public launch is scheduled for Q4 2025." },
  { question: "Is my data safe with Update-Net?", answer: "Absolutely. We employ end-to-end encryption and strictly adhere to GDPR and CCPA guidelines." },
  { question: "Will Update-Net be free to use?", answer: "We offer a generous free tier. Premium features for advanced analytics will be available via subscription." },
  { question: "How is content verified?", answer: "We use a hybrid model of AI initial scanning followed by human review from certified industry experts." },
];

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-extrabold text-slate-900 text-center mb-8">Frequently Asked Questions</h1>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
              <button
                className="w-full flex justify-between items-center p-5 bg-slate-50 hover:bg-slate-100 transition-colors focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-medium text-slate-900 text-left">{faq.question}</span>
                {activeIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-indigo-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-white"
                  >
                    <div className="p-5 text-slate-600 border-t border-slate-100">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
