import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { motion } from 'framer-motion';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-primary-50 min-h-screen"
    >
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200/50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-200">
              F
            </div>
            <span className="text-xl font-bold tracking-tighter text-slate-900">
              Friends<span className="text-emerald-600">AutoHub</span>
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Services</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Track Status</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Pricing</a>
            <button 
              onClick={onStart}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-all active:scale-95"
            >
              Contact Us
            </button>
          </nav>
        </div>
      </header>
      
      <main>
        <Hero onStart={onStart} />
        <Services />
        
        {/* Contact/CTA Section */}
        <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(5,150,105,0.15),transparent)] pointer-events-none" />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tighter">
              Ready to handle your <br /> government paperwork?
            </h2>
            <p className="text-slate-400 mb-12 max-w-[50ch] mx-auto text-lg leading-relaxed">
              Join thousands of satisfied owners who trust Friends Auto Hub for their vehicle documentation needs.
            </p>
            <button 
              onClick={onStart}
              className="h-16 px-10 rounded-2xl bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-900/40 active:scale-95 text-lg"
            >
              Get Started Now
            </button>
          </div>
        </section>
      </main>

      <footer className="py-12 bg-white border-t border-slate-100 mt-20">
        <div className="container mx-auto px-6 flex flex-col md:row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
              F
            </div>
            <span className="text-lg font-bold tracking-tighter text-slate-900">
              Friends<span className="text-emerald-600">AutoHub</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 Friends Auto Hub Pakistan. All rights reserved.</p>
        </div>
      </footer>
    </motion.div>
  );
};
