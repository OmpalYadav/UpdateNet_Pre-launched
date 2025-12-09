import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Briefcase, MapPin, Clock, ArrowRight, X, Send, CheckCircle, FileText, Linkedin, Upload } from 'lucide-react';
import { JobPosting } from '../types';

const jobs: JobPosting[] = [
  {
    id: 1,
    title: "Software Developer (Frontend/Backend)",
    department: "Engineering",
    type: "Full-time",
    location: "Noida, Uttar Pradesh",
    description: "Build the future of verified information. We are looking for experienced developers proficient in React, Node.js, and TypeScript to join our core team."
  },
  {
    id: 2,
    title: "HR Specialist",
    department: "People Ops",
    type: "Full-time",
    location: "Noida, Uttar Pradesh",
    description: "Help us build a world-class team. You will be responsible for talent acquisition, employee relations, and fostering our company culture."
  },
  {
    id: 3,
    title: "Marketing Associate",
    department: "Marketing",
    type: "Full-time",
    location: "Noida, Uttar Pradesh",
    description: "Spread the word about Update-Net. We need a creative mind to handle social media campaigns, content marketing, and community engagement."
  },
  {
    id: 4,
    title: "Data Analyst",
    department: "Data Science",
    type: "Full-time",
    location: "Noida, Uttar Pradesh",
    description: "Derive insights from our verified data streams. You should have strong SQL skills, experience with Python, and a knack for data visualization."
  }
];

// --- 3D Tilt Card Component ---
const TiltCard: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 50 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 50 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -10, 
        scale: 1.02, 
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" 
      }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
};

export const Hiring: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');
  const [fileName, setFileName] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    linkedin: '',
    coverLetter: ''
  });

  const handleApply = (job: JobPosting) => {
    setSelectedJob(job);
    setIsModalOpen(true);
    setFormState('idle');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ name: '', email: '', linkedin: '', coverLetter: '' });
    setFileName(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      // In a real app, this would send data to the backend
    }, 1500);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            className="text-4xl font-extrabold text-slate-900 sm:text-5xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            We’re Hiring 🚀 Join Our Team
          </motion.h1>
          <motion.p 
            className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Be part of the revolution in verified information. We're looking for passionate individuals to help us grow.
          </motion.p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 perspective-1000">
            {jobs.map((job, idx) => (
                <TiltCard
                    key={job.id}
                    className="bg-white rounded-xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-indigo-100 transition-colors duration-300"
                >
                    <div className="flex justify-between items-start mb-4 transform-style-3d">
                        <div style={{ transform: "translateZ(10px)" }}>
                            <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                            <span className="inline-block mt-2 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-100">
                                {job.department}
                            </span>
                        </div>
                        <div 
                            className="bg-indigo-100 p-2.5 rounded-lg flex-shrink-0 relative group/tooltip cursor-help transform-style-3d hover:translate-z-20 transition-transform"
                            style={{ transform: "translateZ(20px)" }}
                        >
                            <Briefcase className="w-5 h-5 text-indigo-600 hover:scale-125 transition-transform duration-200" />
                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-slate-900 rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-lg z-10">
                                Department: {job.department}
                                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                            </div>
                        </div>
                    </div>
                    
                    <p className="text-slate-600 mb-6 leading-relaxed transform-style-3d" style={{ transform: "translateZ(15px)" }}>
                        {job.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-6 border-t border-slate-100 pt-4 transform-style-3d" style={{ transform: "translateZ(10px)" }}>
                        <div className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
                            <div className="relative group/tooltip cursor-help">
                                <Clock className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-all duration-300 group-hover:scale-125" />
                                {/* Tooltip */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-slate-900 rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-lg z-10">
                                    Job Type
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                                </div>
                            </div>
                            {job.type}
                        </div>
                        <div className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
                            <div className="relative group/tooltip cursor-help">
                                <MapPin className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-all duration-300 group-hover:scale-125" />
                                {/* Tooltip */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-slate-900 rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-lg z-10">
                                    Location
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                                </div>
                            </div>
                            {job.location}
                        </div>
                    </div>

                    <motion.button 
                        onClick={() => handleApply(job)}
                        className="w-full py-3 px-4 bg-white border border-indigo-600 text-indigo-600 rounded-lg font-bold hover:bg-indigo-600 hover:text-white transition-all duration-200 flex items-center justify-center gap-2 group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform-style-3d"
                        style={{ transform: "translateZ(30px)" }}
                        whileHover={{ scale: 1.03, boxShadow: "0 10px 20px -5px rgba(79, 70, 229, 0.3)" }}
                        whileTap={{ scale: 0.95 }}
                        aria-label={`Apply for ${job.title}`}
                    >
                        Apply Now
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </TiltCard>
            ))}
        </div>

        {/* Benefits/Culture snippet */}
        <div className="mt-24 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Why Work With Us?</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <motion.div whileHover={{ y: -5 }} className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="text-4xl mb-3">🚀</div>
                    <h3 className="font-semibold text-lg text-slate-900">High Impact</h3>
                    <p className="text-slate-600 text-sm mt-2">Shape the future of information verification.</p>
                </motion.div>
                <motion.div whileHover={{ y: -5 }} className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="text-4xl mb-3">🏝️</div>
                    <h3 className="font-semibold text-lg text-slate-900">Remote First</h3>
                    <p className="text-slate-600 text-sm mt-2">Work from anywhere in the world.</p>
                </motion.div>
                <motion.div whileHover={{ y: -5 }} className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="text-4xl mb-3">💰</div>
                    <h3 className="font-semibold text-lg text-slate-900">Competitive Pay</h3>
                    <p className="text-slate-600 text-sm mt-2">Salary + Equity packages for all roles.</p>
                </motion.div>
            </div>
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {isModalOpen && selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <motion.div 
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              aria-hidden="true"
            />
            
            <motion.div 
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <div>
                  <h2 id="modal-title" className="text-xl font-bold text-slate-900">{selectedJob.title}</h2>
                  <p className="text-sm text-indigo-600 font-medium">Application</p>
                </div>
                <button 
                  onClick={closeModal} 
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content */}
              <div className="p-6 overflow-y-auto">
                
                {/* Job Details Summary */}
                {formState !== 'success' && (
                  <div className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        <Briefcase className="w-3 h-3" /> {selectedJob.department}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        <MapPin className="w-3 h-3" /> {selectedJob.location}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        <Clock className="w-3 h-3" /> {selectedJob.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {selectedJob.description}
                    </p>
                  </div>
                )}

                {formState === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                    role="alert"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Application Sent!</h3>
                    <p className="text-slate-600 mb-8">
                      Thanks for applying for the <strong>{selectedJob.title}</strong> position. Our team will review your application and get back to you shortly.
                    </p>
                    <button 
                      onClick={closeModal}
                      className="px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
                    >
                      Close
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          id="name"
                          required
                          aria-required="true"
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          required
                          aria-required="true"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="linkedin" className="block text-sm font-medium text-slate-700 mb-1">LinkedIn / Portfolio URL</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Linkedin className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                          type="url"
                          name="linkedin"
                          id="linkedin"
                          required
                          aria-required="true"
                          autoComplete="url"
                          value={formData.linkedin}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                          placeholder="https://linkedin.com/in/johndoe"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="resume-upload" className="block text-sm font-medium text-slate-700 mb-1">Resume / CV</label>
                      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-lg hover:border-indigo-400 hover:bg-slate-50 transition-all cursor-pointer relative group focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2">
                        <input 
                            id="resume-upload" 
                            name="resume" 
                            type="file" 
                            required
                            aria-required="true"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            accept=".pdf,.doc,.docx" 
                            onChange={handleFileChange}
                            aria-describedby="file-constraints"
                        />
                        <div className="space-y-1 text-center">
                          {fileName ? (
                              <div className="flex flex-col items-center text-indigo-600">
                                  <FileText className="h-10 w-10 mb-2" />
                                  <span className="text-sm font-medium">{fileName}</span>
                                  <span className="text-xs text-indigo-400">Click to change</span>
                              </div>
                          ) : (
                              <>
                                <Upload className="mx-auto h-12 w-12 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                                <div className="flex text-sm text-slate-600 justify-center">
                                  <span className="relative cursor-pointer rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                                    Upload a file
                                  </span>
                                  <p className="pl-1">or drag and drop</p>
                                </div>
                                <p id="file-constraints" className="text-xs text-slate-500">
                                  PDF, DOC up to 10MB
                                </p>
                              </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2">
                         <label htmlFor="coverLetter" className="block text-sm font-medium text-slate-700 mb-1">Cover Letter</label>
                         <textarea
                            id="coverLetter"
                            name="coverLetter"
                            rows={3}
                            value={formData.coverLetter}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                            placeholder="Tell us why you're a great fit..."
                         />
                    </div>

                    <div className="mt-6">
                        <button
                          type="submit"
                          disabled={formState === 'sending'}
                          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                        >
                          {formState === 'sending' ? (
                            <div className="flex items-center">
                              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Sending...
                            </div>
                          ) : (
                            <>Submit Application</>
                          )}
                        </button>
                    </div>
                    
                    <div className="mt-4 text-center">
                        <a href="mailto:ompalyadav.dev@gmail.com" className="text-xs text-slate-400 hover:text-indigo-600 transition-colors">
                            Prefer email? You can also send your resume to ompalyadav.dev@gmail.com
                        </a>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};