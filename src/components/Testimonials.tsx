import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Albert",
      type: "Student Visa Client",
      text: "Thank you for making the process of getting a Canada visa so easy. Your phone and email response was prompt and courteous. I received my passport with the visa one day earlier than anticipated.",
    },
    {
      name: "Christine Eve",
      type: "PR Applicant",
      text: "Thank you for making the process of getting a Canada visa so easy. Highly recommend Seabird Immigration for their professionalism and fast service.",
    },
    {
      name: "Michale Albert",
      type: "Work Permit Client",
      text: "Great experience working with the team. They were transparent throughout the whole PR process and guided us perfectly.",
    },
  ];

  return (
    <section className="w-full py-24 px-4 bg-[var(--dark)] text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--dark)] to-slate-800 z-0"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Client Success Stories
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto"
          >
            Join the 10,000+ happy clients we've helped successfully immigrate to Canada.
          </motion.p>
        </div>

        <div className="flex overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="snap-center shrink-0 w-[85vw] md:w-[400px] bg-slate-800/50 backdrop-blur-xl p-8 rounded-3xl border border-slate-700 relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-700 opacity-50" />
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-200 italic mb-8 relative z-10 text-lg leading-relaxed">"{t.text}"</p>
              <div className="relative z-10">
                <div className="font-bold text-white text-lg">{t.name}</div>
                <div className="text-[var(--primary)] font-medium text-sm">{t.type}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
