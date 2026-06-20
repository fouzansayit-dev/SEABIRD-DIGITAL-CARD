import { motion } from 'framer-motion';

export function AboutCompany() {
  return (
    <section className="w-full py-20 px-4 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <div className="inline-block px-4 py-1.5 bg-slate-100 rounded-full text-slate-600 font-semibold text-sm mb-6">
            About Seabird Immigration
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Navigating Your Path to Canada
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            At <strong className="text-slate-900">Seabird Immigration Consultancy Inc.</strong>, we provide honest, transparent, and personalized immigration consulting services. With years of experience and in-depth knowledge of Canadian immigration laws, we help individuals, students, families, and businesses successfully immigrate to Canada.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            We take the time to understand your unique goals and create a tailored strategy to maximize your success. Your journey to Canada deserves expert guidance and unwavering support.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)] to-orange-500 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-xl"></div>
          <div className="relative bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-xl">
            <ul className="space-y-6">
              {[
                { number: "10+", label: "Years Experience" },
                { number: "10,000+", label: "Happy Clients Served" },
                { number: "99%", label: "Visa Approval Rate" },
              ].map((stat, i) => (
                <li key={i} className="flex items-center gap-6">
                  <div className="text-4xl font-extrabold text-[var(--primary)] w-24">{stat.number}</div>
                  <div className="text-lg font-medium text-slate-700">{stat.label}</div>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
