
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="text-white text-xl font-bold mb-4">M-TECH SOLUTION</div>
            <p className="text-sm leading-relaxed">
              Malaysia's leading IT repair specialist. Providing reliable solutions for your digital lifestyle since 2012. 
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 underline decoration-blue-500 underline-offset-4">KL Main Branch</h4>
            <ul className="text-sm space-y-2">
              <li>Lot G032, Ground Floor</li>
              <li>Plaza Low Yat, Bukit Bintang</li>
              <li>55100 Kuala Lumpur</li>
              <li>Open: 10AM - 10PM Daily</li>
              <li>Tel: +60 3-2144 8888</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 underline decoration-blue-500 underline-offset-4">Selangor Branch</h4>
            <ul className="text-sm space-y-2">
              <li>No. 22-G, Jalan SS15/4D</li>
              <li>47500 Subang Jaya</li>
              <li>Selangor Darul Ehsan</li>
              <li>Open: 10AM - 8PM (Mon-Sat)</li>
              <li>Tel: +60 3-5612 9999</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Check Repair Status</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Career Opportunities</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Corporate Service (SME)</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© 2024 M-Tech Solution (M) Sdn Bhd. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
