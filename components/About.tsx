import React from 'react';
import { CV_DATA } from '../constants';
import { Award, BookOpen, GraduationCap, Briefcase } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      
      {/* Nature Background: Forest/Trees for Growth */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop" 
          alt="Forest Sunlight" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-stone-50/90 backdrop-blur-sm"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Side: Summary & Education */}
          <div className="lg:w-1/3 space-y-8">
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-white">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <GraduationCap className="text-teal-600" />
                من هي رغد؟
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                {CV_DATA.summary}
              </p>
              <div className="border-t border-slate-100 pt-6">
                <h3 className="font-bold text-slate-800 mb-2">التعليم</h3>
                <p className="text-teal-700 font-medium">بكالوريوس علم نفس</p>
                <p className="text-slate-500 text-sm">جامعة جدة</p>
                <p className="text-slate-500 text-xs mt-1">2019 - 2024</p>
              </div>
            </div>

            <div className="bg-teal-900 text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
               {/* Decorative faint tree rings or organic shapes */}
               <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
               <div className="absolute top-0 left-0 w-32 h-32 bg-teal-800 rounded-full blur-2xl -translate-x-10 -translate-y-10"></div>
               <div className="relative z-10">
                 <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                   <Award className="text-teal-300" />
                   المهارات الأساسية
                 </h3>
                 <div className="flex flex-wrap gap-2">
                    {CV_DATA.skills[0].items.map((skill, i) => (
                      <span key={i} className="bg-white/10 px-3 py-1 rounded-full text-sm backdrop-blur-md border border-white/5">
                        {skill}
                      </span>
                    ))}
                 </div>
               </div>
            </div>
          </div>

          {/* Right Side: Experience Timeline */}
          <div className="lg:w-2/3">
             <h2 className="text-3xl font-bold text-slate-800 mb-8 flex items-center gap-3">
               <Briefcase className="text-teal-600" />
               الخبرات العملية
             </h2>
             <div className="space-y-8">
               {CV_DATA.experience.map((exp, index) => (
                 <div key={index} className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-white hover:shadow-lg hover:border-teal-100 transition-all flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/4 flex-shrink-0">
                      <h4 className="text-lg font-bold text-teal-700">{exp.role}</h4>
                      <p className="text-slate-800 font-semibold text-sm">{exp.place}</p>
                      <span className="inline-block mt-2 px-3 py-1 bg-stone-100 text-stone-600 text-xs rounded-full">
                        {exp.period}
                      </span>
                    </div>
                    <div className="md:w-3/4 border-r-2 border-slate-100 pr-6 mr-[-1.5rem] md:mr-0 md:pr-0 md:border-r-0 md:border-l-2 md:pl-6 md:border-slate-100">
                       <ul className="space-y-3">
                         {exp.details.map((detail, idx) => (
                           <li key={idx} className="text-slate-600 text-sm flex items-start gap-2">
                             <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-1.5 flex-shrink-0"></div>
                             {detail}
                           </li>
                         ))}
                       </ul>
                    </div>
                 </div>
               ))}
             </div>

             <div className="mt-8 bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-white">
               <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                 <BookOpen className="text-teal-600" />
                 الدورات والشهادات
               </h3>
               <ul className="grid md:grid-cols-2 gap-4">
                 <li className="flex items-center gap-3 text-slate-600 text-sm">
                   <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                   تأهيل أخصائيي علم النفس (18 ساعة)
                 </li>
                 <li className="flex items-center gap-3 text-slate-600 text-sm">
                   <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                   كيف نتعامل مع مخاوفنا (RAM Training)
                 </li>
                 <li className="flex items-center gap-3 text-slate-600 text-sm">
                   <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                   برنامج إعداد المدربين (25 ساعة)
                 </li>
                 <li className="flex items-center gap-3 text-slate-600 text-sm">
                   <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                   علم النفس الإداري (نظرية DISC)
                 </li>
               </ul>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};