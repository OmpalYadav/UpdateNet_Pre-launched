import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const milestones = [
  { year: '2025', quarter: 'Q1', title: 'Platform Alpha', desc: 'Core infrastructure setup and initial content partnerships.', status: 'completed' },
  { year: '2025', quarter: 'Q2', title: 'Beta Release', desc: 'Public beta access for first 10k users. Feedback loop implementation.', status: 'in-progress' },
  { year: '2025', quarter: 'Q3', title: 'Mobile App', desc: 'Native iOS and Android applications for on-the-go updates.', status: 'upcoming' },
  { year: '2025', quarter: 'Q4', title: 'Global Launch', desc: 'Full public release with premium features and enterprise API.', status: 'upcoming' },
];

export const Roadmap: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: -20, rotateX: 20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8 }}
            style={{ perspective: 1000 }}
          >
            <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">Product Roadmap</h1>
            <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
              Visualizing our trajectory into the future of information.
            </p>
          </motion.div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-indigo-200 via-purple-300 to-indigo-200 rounded-full z-0 hidden md:block"></div>

          <div className="space-y-24">
            {milestones.map((item, idx) => (
              <TimelineItem key={idx} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TimelineItem: React.FC<{ item: any, index: number }> = ({ item, index }) => {
    const isEven = index % 2 === 0;
    
    return (
        <motion.div 
            className={`flex flex-col md:flex-row items-center justify-between relative z-10 ${isEven ? 'md:flex-row-reverse' : ''}`}
            initial={{ opacity: 0, y: 50, rotateY: isEven ? -15 : 15 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            style={{ perspective: 1000 }}
        >
            {/* Content Card */}
            <motion.div 
                className="w-full md:w-5/12 group"
                whileHover={{ scale: 1.02, rotateX: 5 }}
            >
                <div className="bg-white p-8 rounded-2xl shadow-xl shadow-indigo-100/50 border border-slate-100 relative overflow-hidden transform-style-3d transition-transform duration-500">
                    <div className={`absolute top-0 left-0 w-2 h-full ${
                         item.status === 'completed' ? 'bg-green-500' : 
                         item.status === 'in-progress' ? 'bg-indigo-600' : 'bg-slate-300'
                    }`}></div>
                    
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 bg-slate-100 text-slate-600">
                        {item.quarter} {item.year}
                    </span>
                    
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    
                    {item.status === 'in-progress' && (
                         <div className="mt-4 w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                             <motion.div 
                                className="h-full bg-indigo-600"
                                initial={{ width: 0 }}
                                whileInView={{ width: '60%' }}
                                transition={{ duration: 1, delay: 0.5 }}
                             />
                         </div>
                    )}
                </div>
            </motion.div>

            {/* Center Node */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-indigo-100 shadow-lg flex items-center justify-center z-20 my-4 md:my-0 hidden md:flex">
                <div className={`w-4 h-4 rounded-full ${
                     item.status === 'completed' ? 'bg-green-500' : 
                     item.status === 'in-progress' ? 'bg-indigo-600 animate-pulse' : 'bg-slate-300'
                }`}></div>
            </div>

            {/* Empty space for the other side */}
            <div className="w-full md:w-5/12 hidden md:block"></div>
        </motion.div>
    )
}