import React from 'react';
import { ArrowLeft, Sparkles, ShieldCheck, Heart, Lock } from 'lucide-react';
import { INTRO_TEXT } from '../constants';

export const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative w-full min-h-[95vh] flex items-center justify-center overflow-hidden bg-stone-50">
      
      {/* الخلفية الهادئة (بحر ناعم) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=2071&auto=format&fit=crop" 
          alt="Calm Sea" 
          className="w-full h-full object-cover opacity-50"
        />
        {/* تدرج لوني عمودي للتركيز على الوسط */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-50 via-stone-50/80 to-teal-50/50"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10 flex flex-col items-center text-center animate-[fadeIn_0.8s_ease-out]">
        
        {/* الشعار الترحيبي */}
        <div className="inline-flex items-center gap-2 px-6 py-2 mb-8 rounded-full bg-white/90 backdrop-blur-md border border-teal-100 shadow-sm hover:shadow-md transition-all cursor-default">
          <Sparkles className="w-5 h-5 text-teal-600" />
          <span className="text-teal-800 text-sm font-bold tracking-wide">
            {INTRO_TEXT.greeting}
          </span>
        </div>
        
        {/* العنوان الرئيسي */}
        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-800 leading-tight mb-6 max-w-4xl">
          استشارتك النفسية <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-800 relative inline-block mt-2">
             خطوة نحو الاطمئنان
          </span>
        </h1>
        
        {/* النص الوصفي */}
        <p className="text-xl lg:text-2xl text-slate-600 leading-relaxed max-w-2xl font-medium mb-10">
          {INTRO_TEXT.welcome}
          <br className="mt-2 block text-slate-500 text-lg" />
           أنا هنا لأسمعك، وأساعدك تتجاوز ضغوطك وتستعيد توازنك، <br className="hidden md:block"/> بكل خصوصية وأمان.
        </p>
        
        {/* الأزرار */}
        <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto justify-center mb-12">
          <a 
            href="#contact"
            onClick={(e) => scrollToSection(e, 'contact')}
            className="px-10 py-5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-2xl shadow-xl shadow-teal-700/20 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 text-lg cursor-pointer"
          >
            <span>احجز جلستك الأولى</span>
            <ArrowLeft className="w-6 h-6" />
          </a>
          <a 
            href="#services"
            onClick={(e) => scrollToSection(e, 'services')}
            className="px-10 py-5 bg-white/80 backdrop-blur-sm border border-teal-200 text-teal-800 font-bold rounded-2xl hover:bg-white transition-colors flex items-center justify-center text-lg cursor-pointer"
          >
            تعرف على خدماتي
          </a>
        </div>

        {/* أيقونات الثقة */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 pt-8 border-t border-slate-200/60 w-full max-w-3xl">
          <div className="flex items-center gap-3 bg-white/60 px-6 py-3 rounded-full border border-teal-50/50 shadow-sm">
            <ShieldCheck className="w-6 h-6 text-teal-600" />
            <span className="text-slate-700 font-bold text-sm sm:text-base">مرخص ومعتمد</span>
          </div>
          <div className="flex items-center gap-3 bg-white/60 px-6 py-3 rounded-full border border-teal-50/50 shadow-sm">
            <Lock className="w-6 h-6 text-teal-600" />
            <span className="text-slate-700 font-bold text-sm sm:text-base">سرية تامة</span>
          </div>
          <div className="flex items-center gap-3 bg-white/60 px-6 py-3 rounded-full border border-teal-50/50 shadow-sm">
            <Heart className="w-6 h-6 text-teal-600" />
            <span className="text-slate-700 font-bold text-sm sm:text-base">دعم مستمر</span>
          </div>
        </div>

      </div>
    </section>
  );
};