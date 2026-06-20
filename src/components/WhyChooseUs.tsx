import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    { title: "Professional Guidance", desc: "Expert advice from certified consultants." },
    { title: "Transparent Process", desc: "Clear communication with no hidden fees." },
    { title: "Personalized Solutions", desc: "Tailored immigration strategies." },
    { title: "Timely Communication", desc: "Prompt updates on your application status." },
    { title: "Client-Focused Approach", desc: "Your success is our top priority." },
    { title: "End-to-End Support", desc: "From initial consultation to final visa approval." },
  ];

  return (
    <section className="w-full py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Why Choose Us</h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            We simplify the complex immigration process with our proven track record, expert knowledge, and dedication to our clients.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=1000&auto=format&fit=crop" 
            alt="Consultation Meeting" 
            className="w-full h-auto rounded-3xl shadow-xl"
          />
        </motion.div>

        <div className="flex-1 w-full space-y-6">
          {reasons.map((reason, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 items-start bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-slate-300 transition-colors"
            >
              <div className="mt-1">
                <CheckCircle2 className="w-6 h-6 text-[var(--success)]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{reason.title}</h3>
                <p className="text-slate-600">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
