
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Trust Section */}
        <section className="py-12 bg-white border-y border-slate-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale contrast-125">
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" className="h-8" alt="Apple" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" className="h-8" alt="Samsung" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Dell_Logo.svg" className="h-8" alt="Dell" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg" className="h-8" alt="Xiaomi" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Lenovo_logo_2015.svg" className="h-8" alt="Lenovo" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/d/de/Asus_Logo.svg" className="h-8" alt="Asus" />
            </div>
          </div>
        </section>

        <Services />

        {/* Diagnostic CTA Section */}
        <section className="bg-blue-600 py-16">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h2 className="text-3xl font-extrabold mb-4">Don't know what's wrong with your device?</h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Use our AI-powered diagnostic tool (bottom right) for an instant analysis or visit our specialists for a free 15-minute diagnostic session.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                Schedule Consultation
              </button>
              <a 
                href="https://wa.me/60123456789"
                className="bg-blue-700 text-white px-8 py-3 rounded-lg font-bold border border-blue-500 hover:bg-blue-800 transition-colors"
              >
                Chat via WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Contact/Map Section */}
        <section id="contact" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Request a Service Quote</h2>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Quote request sent! We will contact you shortly.'); }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                      <input type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number (WhatsApp)</label>
                      <input type="tel" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none" placeholder="+60" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Device Model</label>
                    <input type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none" placeholder="e.g. MacBook Pro M2, iPhone 14 Pro" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Issue Description</label>
                    <textarea rows={4} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none" placeholder="Explain the problem..." required></textarea>
                  </div>
                  <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                    Send Quote Request
                  </button>
                </form>
              </div>
              
              <div className="h-full flex flex-col justify-between">
                <div className="bg-slate-100 rounded-2xl p-4 h-[350px] overflow-hidden relative border border-slate-200 shadow-inner">
                  {/* Placeholder for real Google Maps */}
                  <div className="absolute inset-0 flex items-center justify-center text-slate-400 bg-slate-200">
                    <div className="text-center">
                      <svg className="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p className="font-semibold">Plaza Low Yat, KL</p>
                      <p className="text-sm">Main Service Center Location</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Working Hours</h4>
                      <p className="text-sm text-slate-500">Daily: 10AM - 10PM</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Phone Support</h4>
                      <p className="text-sm text-slate-500">+60 3-2144 8888</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
