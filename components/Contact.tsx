import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Twitter, Linkedin, Calendar, Lock, ExternalLink } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-white py-16 relative overflow-hidden">
      
      {/* Dark Nature Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2070&auto=format&fit=crop" 
          alt="Dark Nature" 
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-slate-900/90"></div>
      </div>

      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-500 via-emerald-400 to-teal-500 z-10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* CTA Side */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold leading-tight">
              هل أنت مستعد لتغيير حياتك؟ <br />
              <span className="text-teal-400">لنبدأ الرحلة سوياً.</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-md">
              لحجز الاستشارات والتواصل المباشر، يرجى زيارة حسابي على منصة X. صحتك النفسية تستاهل الاهتمام.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a 
                href={CONTACT_INFO.twitter} 
                target="_blank" 
                rel="noreferrer"
                className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-500/30 transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                حجز موعد استشارة
              </a>
              <div className="flex items-center gap-2 text-slate-400 px-4 py-4">
                <Lock className="w-5 h-5" />
                <span className="text-sm">سرية وخصوصية تامة</span>
              </div>
            </div>
          </div>

          {/* Contact Info Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Twitter Card (Primary for Booking) */}
            <a href={CONTACT_INFO.twitter} target="_blank" rel="noreferrer" className="bg-slate-800/80 backdrop-blur-md p-6 rounded-2xl border border-slate-700 hover:bg-slate-750 hover:border-teal-500/50 transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-teal-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-4">
                <Twitter className="w-8 h-8 text-white group-hover:text-teal-400 transition-colors" />
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal-400 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-1">منصة X</h3>
              <p className="text-teal-400 text-sm font-medium">لحجز الاستشارات والتواصل</p>
              <p className="text-slate-500 text-sm mt-3 dir-ltr text-right">@roo_22335</p>
            </a>

            {/* LinkedIn Card */}
            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="bg-slate-800/80 backdrop-blur-md p-6 rounded-2xl border border-slate-700 hover:bg-slate-750 hover:border-blue-500/50 transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start mb-4">
                <Linkedin className="w-8 h-8 text-white group-hover:text-blue-400 transition-colors" />
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-1">لينكد إن</h3>
              <p className="text-slate-400 text-sm font-medium">للسيرة الذاتية والمهنية</p>
              <p className="text-slate-500 text-sm mt-3">Raghad Alzhrani</p>
            </a>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} أ.رغــد الزهراني. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};