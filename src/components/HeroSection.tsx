import { motion } from 'framer-motion';
import { ShieldCheck, Phone, CalendarClock } from 'lucide-react';

export function HeroSection() {
  const servicePills = ['Student Visa', 'Work Permit', 'PR', 'Visitor Visa'];

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center py-20 px-4 overflow-hidden">
      {/* Animated Floating Backgrounds */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -right-[10%] w-[500px] h-[500px] rounded-full bg-[var(--primary)] blur-[120px] opacity-20"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[40%] -left-[10%] w-[400px] h-[400px] rounded-full bg-[var(--dark)] blur-[100px] opacity-10"
        />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* Logo Area */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-8 p-4 rounded-3xl glass shadow-xl shadow-[var(--primary)]/10"
        >
          <img 
            src="https://seabirdimmigration.ca/wp-content/uploads/2023/10/Seabird-Logo-1.png" 
            alt="Seabird Immigration Logo" 
            className="h-20 md:h-24 object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement!.innerHTML = '<span class="text-3xl font-extrabold text-[var(--primary)] px-4 py-2 block">SEABIRD</span>';
            }}
          />
        </motion.div>

        {/* Headlines */}
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-4"
        >
          Seabird Immigration
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl md:text-2xl text-slate-600 mb-8 font-medium max-w-2xl"
        >
          Your Trusted Partner for Canadian Immigration
        </motion.p>

        {/* Verification Badge */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center gap-2 bg-green-50/80 backdrop-blur-sm border border-green-200 text-green-700 px-5 py-2.5 rounded-full mb-10 shadow-sm"
        >
          <ShieldCheck className="w-5 h-5 text-green-600" />
          <span className="font-semibold text-sm">Verified Licensed Consultants</span>
        </motion.div>

        {/* Service Pills */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {servicePills.map((pill, idx) => (
            <span key={idx} className="px-5 py-2 bg-white/60 backdrop-blur-md text-slate-800 rounded-full text-sm font-semibold border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              {pill}
            </span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4"
        >
          <a href="tel:+15875240800" className="flex items-center justify-center gap-2 bg-[var(--primary)] hover:bg-[#b01e1e] text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-[var(--primary)]/30 transition-all hover:-translate-y-1 active:scale-95">
            <Phone className="w-5 h-5" />
            Call Now
          </a>
          <a href="#book" className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-slate-200/50 border border-slate-100 transition-all hover:-translate-y-1 active:scale-95">
            <CalendarClock className="w-5 h-5" />
            Book Consultation
          </a>
        </motion.div>

      </div>
    </section>
  );
}
