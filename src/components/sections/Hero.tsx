import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { ArrowRight, ShieldCheck } from '@phosphor-icons/react';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="relative min-h-[90dvh] flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-6 border border-emerald-100">
            <ShieldCheck weight="fill" className="w-4 h-4" />
            <span>Authorized Excise Consultants</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tighter leading-[1.1] mb-6">
            Your Vehicle <br />
            <span className="text-emerald-600">Documentation</span> <br />
            Simplified.
          </h1>
          
          <p className="text-lg text-slate-600 mb-10 max-w-[50ch] leading-relaxed">
            From new registrations to ownership transfers, we handle the government paperwork so you don't have to. Fast, secure, and professional services across Punjab.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" onClick={onStart} className="gap-2 group">
              Start Registration
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg">
              Explore Services
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-slate-200 pt-8">
            <div>
              <p className="text-2xl font-bold text-slate-900">5k+</p>
              <p className="text-sm text-slate-500">Cars Registered</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900"> Punjab</p>
              <p className="text-sm text-slate-500">Regions Covered</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">4.9/5</p>
              <p className="text-sm text-slate-500">Customer Rating</p>
            </div>
          </div>
        </motion.div>

        {/* Right Asset - Asymmetric & Dynamic */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-0">
             {/* Large background blob */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-emerald-100/50 rounded-full blur-3xl -z-10" />
             
             {/* Abstract Vehicle Representation - Premium Image usage following rules */}
             <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white transform rotate-3 hover:rotate-0 transition-transform duration-700">
               <img 
                 src="https://picsum.photos/seed/friendsautohub/800/1000" 
                 alt="Premium car in Pakistan" 
                 className="w-full h-auto object-cover"
               />
             </div>

             {/* Floating Info Cards */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
             >
               <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                 <ShieldCheck weight="bold" />
               </div>
               <div>
                  <p className="text-xs text-slate-500 font-medium">Verified by</p>
                  <p className="text-sm font-bold">Excise Punjab</p>
               </div>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
