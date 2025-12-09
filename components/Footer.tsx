import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Twitter, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="bg-gradient-to-tr from-indigo-500 to-purple-600 p-2 rounded-lg shadow-md">
                <Check className="h-5 w-5 text-white stroke-[3]" />
              </div>
              <span className="font-bold text-xl tracking-tight">
                <span className="text-white">Update</span>
                <span className="text-indigo-400">Net</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              Making Quality Information Accessible to Everyone. Join the revolution in verified tech news.
            </p>
            <div className="flex space-x-4">
              <a href="https://x.com/OmpalYadav1450" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="https://www.linkedin.com/in/ompalyadav-dev/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="https://github.com/OmpalYadav" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Github className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/why-us" className="text-sm hover:text-white transition-colors">Why Choose Us</Link></li>
              <li><Link to="/roadmap" className="text-sm hover:text-white transition-colors">Roadmap</Link></li>
              <li><Link to="/blog" className="text-sm hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/hiring" className="text-sm hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-sm hover:text-white transition-colors">Help Center</Link></li>
              <li><Link to="/contact" className="text-sm hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="text-sm hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link to="/legal" className="text-sm hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/legal" className="text-sm hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/legal" className="text-sm hover:text-white transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-500">© 2025 Update-Net. All rights reserved.</p>
          <div className="flex items-center gap-2 mt-4 md:mt-0 text-sm text-slate-500">
             <span>Designed & Engineered for Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
};