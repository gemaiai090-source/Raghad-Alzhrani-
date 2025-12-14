import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { ServiceDetail } from '../types';
import { Brain, HeartHandshake, Zap, Users, Smile, Baby, ShieldCheck, X } from 'lucide-react';

const icons: Record<string, React.ElementType> = {
  Brain, HeartHandshake, Zap, Users, Smile, Baby, ShieldCheck
};

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  const openService = (service: ServiceDetail) => setSelectedService(service);
  const closeService = () => setSelectedService(null);

  const handleBookNow = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeService();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      
      {/* Nature Background: Sky/Clouds for Clarity */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?q=80&w=2068&auto=format&fit=crop" 
          alt="Sky and Clouds" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-white/80 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">خدماتي العلاجية</h2>
          <p className="text-slate-600 max-w-2xl mx-auto font-medium">
            برامج متخصصة مصممة خصيصاً لاحتياجاتك، نستخدم فيها أحدث الأساليب العلاجية القائمة على الأدلة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const Icon = icons[service.iconName] || Brain;
            return (
              <div 
                key={service.id}
                onClick={() => openService(service)}
                className="group relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 cursor-pointer hover:bg-teal-600 transition-all duration-500 shadow-sm hover:shadow-2xl border border-white/50"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-white mb-3 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 group-hover:text-teal-50 text-sm leading-relaxed transition-colors">
                  {service.shortDescription}
                </p>
                <div className="mt-6 flex items-center text-teal-600 font-semibold text-sm group-hover:text-white">
                  <span>اقرأ التفاصيل</span>
                  <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal for Details */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md" onClick={closeService}>
          <div 
            className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-[fadeIn_0.2s_ease-out]" 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeService}
              className="absolute top-6 left-6 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
            >
              <X className="w-6 h-6 text-slate-600" />
            </button>

            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                   {(() => {
                      const Icon = icons[selectedService.iconName] || Brain;
                      return <Icon className="w-6 h-6 text-teal-600" />;
                   })()}
                </div>
                <h3 className="text-2xl font-bold text-slate-800">{selectedService.title}</h3>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-lg font-bold text-teal-700 mb-2">عن هذه الحالة</h4>
                  <p className="text-slate-700 leading-relaxed">{selectedService.fullDescription}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-red-50 p-6 rounded-2xl">
                    <h4 className="text-lg font-bold text-red-800 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      الأعراض الشائعة
                    </h4>
                    <ul className="space-y-2">
                      {selectedService.symptoms.map((symptom, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700 text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-red-300 rounded-full flex-shrink-0"></span>
                          {symptom}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-teal-50 p-6 rounded-2xl">
                    <h4 className="text-lg font-bold text-teal-800 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                      كيف نشتغل سوا؟
                    </h4>
                    <ul className="space-y-2">
                      {selectedService.treatment.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700 text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-teal-300 rounded-full flex-shrink-0"></span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex justify-end">
                  <a href="#contact" onClick={handleBookNow} className="bg-teal-600 text-white px-6 py-3 rounded-xl hover:bg-teal-700 transition-colors font-bold shadow-lg shadow-teal-600/20 cursor-pointer">
                    احجز استشارتك لهذه الحالة
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};