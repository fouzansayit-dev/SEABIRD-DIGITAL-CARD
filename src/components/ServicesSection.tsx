import { motion, type Variants } from 'framer-motion';
import { GraduationCap, Plane, Briefcase, FileCheck, Building2, ShieldCheck } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      title: "Student Visa",
      desc: "Institution selection, SOP writing, and professional visa application guidance for international students.",
      icon: <GraduationCap className="w-8 h-8 text-[var(--primary)]" />,
    },
    {
      title: "Visitor Visa",
      desc: "Tourist and family visit applications. Comprehensive assistance for short-term stays in Canada.",
      icon: <Plane className="w-8 h-8 text-[var(--primary)]" />,
    },
    {
      title: "Work Permit",
      desc: "Employer-sponsored and independent work permit solutions including Open Work Permits.",
      icon: <Briefcase className="w-8 h-8 text-[var(--primary)]" />,
    },
    {
      title: "Permanent Residency",
      desc: "Express Entry, PNP, and tailored PR pathways with dedicated application support.",
      icon: <FileCheck className="w-8 h-8 text-[var(--primary)]" />,
    },
    {
      title: "LMIA Assistance",
      desc: "Expert guidance for employers and foreign workers navigating the LMIA process.",
      icon: <Building2 className="w-8 h-8 text-[var(--primary)]" />,
    },
    {
      title: "Business Immigration",
      desc: "Canadian business, start-up, and investment immigration solutions.",
      icon: <ShieldCheck className="w-8 h-8 text-[var(--primary)]" />,
    },
  ];

  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section className="w-full py-24 px-4 bg-slate-50 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
          >
            Immigration Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Comprehensive and personalized solutions for your journey to Canada.
          </motion.p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-[var(--primary)]/5 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Gradient border effect via pseudo-element simulation */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="mb-6 p-4 bg-slate-50 rounded-2xl inline-block group-hover:bg-red-50 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
