import React from 'react';
import { PROCESS } from '../constants';
import { ClipboardList, HeartHandshake, LineChart, CalendarCheck } from 'lucide-react';

const icons: Record<string, React.ElementType> = {
  ClipboardList, HeartHandshake, LineChart, CalendarCheck
};

export const Process: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      
      {/* Nature Background: Water/Flow for Process */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" 
          alt="Calm Water Flow" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-white/90 backdrop-blur-[1px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">كيف تمضي الجلسة مع رغد؟</h2>
          <p className="text-slate-500 font-medium">خطوات واضحة وعملية لنضمن لك أقصى استفادة من وقتك.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS.map((step, index) => {
            const Icon = icons[step.iconName];
            return (
              <div key={index} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-white shadow-lg relative group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 mx-auto border-4 border-stone-50 shadow-md group-hover:bg-teal-50 transition-colors">
                  <Icon className="w-8 h-8 text-teal-600" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                </div>
                {/* Number Badge */}
                <div className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-400 font-bold text-xs">
                  {index + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};