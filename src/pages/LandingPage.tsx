import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Activity, Sparkles, Command, ArrowRight } from "lucide-react";

export default function LandingPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030712] overflow-hidden flex flex-col font-sans">
      {/* Dynamic Ambient Background */}
      <div 
        className="absolute inset-0 z-0 opacity-40 mix-blend-screen transition-opacity duration-1000"
        style={{
          background: `radial-gradient(1200px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(56, 189, 248, 0.15), transparent 40%),
                       radial-gradient(800px circle at 20% 80%, rgba(139, 92, 246, 0.1), transparent 50%),
                       radial-gradient(800px circle at 80% 20%, rgba(16, 185, 129, 0.05), transparent 50%)`
        }}
      />
      <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>

      {/* Header */}
      <header className="relative z-10 w-full px-8 py-6 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shadow-inner shadow-white/20">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">MediDeskAI</span>
        </div>
        <button 
          onClick={() => navigate('/login')}
          className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-md border border-white/10 transition-all active:scale-95"
        >
          Portal Login
        </button>
      </header>

      {/* Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 shadow-lg shadow-sky-500/10">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-semibold text-sky-200 tracking-wider uppercase">Next-Gen Autonomous Workflow</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 leading-tight drop-shadow-sm max-w-5xl">
            The Future of <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500">
              Healthcare Ops
            </span>
          </h1>
          
          <p className="text-lg lg:text-2xl text-slate-400 max-w-3xl font-light leading-relaxed mt-4">
            Meet <strong className="text-slate-200 font-medium">MediDeskAI</strong>. 
            An autonomous, cinematic front desk designed to handle scheduling, triage, and multi-agent workflows 24/7 with zero human intervention.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto">
            <button 
              onClick={() => navigate('/login')}
              className="px-8 py-4 rounded-xl bg-white text-slate-900 font-bold text-lg hover:bg-slate-100 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-white/10 hover:shadow-white/20 hover:-translate-y-1"
            >
              Enter System
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              className="px-8 py-4 rounded-xl bg-white/5 text-white border border-white/10 font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-md hover:-translate-y-1"
            >
              Watch Demo
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-16 pt-12 border-t border-white/10 max-w-4xl mx-auto">
            <div className="flex flex-col gap-2 items-center">
              <div className="flex items-center gap-3 text-emerald-400">
                <Activity className="w-6 h-6" />
                <span className="text-4xl md:text-5xl font-bold text-white tracking-tighter">99.9%</span>
              </div>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Uptime Reliability</span>
            </div>
            
            <div className="flex flex-col gap-2 items-center">
              <div className="flex items-center gap-3 text-sky-400">
                <Command className="w-6 h-6" />
                <span className="text-4xl md:text-5xl font-bold text-white tracking-tighter">5x</span>
              </div>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Efficiency Multiplier</span>
            </div>
            
            <div className="flex flex-col gap-2 items-center">
              <div className="flex items-center gap-3 text-purple-400">
                <Shield className="w-6 h-6" />
                <span className="text-4xl md:text-5xl font-bold text-white tracking-tighter">SOC2</span>
              </div>
              <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Security Certified</span>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 border-t border-white/5 text-center">
         <p className="text-[11px] text-slate-600 font-medium uppercase tracking-widest">
            HIPAA Compliant · End-to-end Encrypted
         </p>
      </footer>
    </div>
  );
}
