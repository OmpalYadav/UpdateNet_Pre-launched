import React from 'react';

export const Legal: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Privacy Policy</h2>
            <p className="text-slate-600 leading-relaxed">
              At Update-Net, we take your privacy seriously. We only collect the minimum amount of data necessary to provide our services. 
              This includes your email address for account management and preferences for your content feed. We do not sell your personal 
              data to third parties. All data is encrypted at rest and in transit.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Terms of Service</h2>
            <p className="text-slate-600 leading-relaxed">
              By using Update-Net, you agree to abide by our community guidelines. This means respecting intellectual property rights, 
              maintaining civil discourse in community sections, and not attempting to exploit the platform's infrastructure. 
              We reserve the right to terminate accounts that violate these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Cookie Policy</h2>
            <p className="text-slate-600 leading-relaxed">
              We use cookies to enhance your browsing experience, such as remembering your login status and preference settings. 
              You can control cookie settings through your browser. Essential cookies are required for the site to function properly, 
              while analytics cookies help us improve the platform.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
