import { motion, type Variants } from 'framer-motion';
import { Phone, MessageCircle, Mail, Globe, MapPin, CalendarClock } from 'lucide-react';

export function QuickActions() {
  const actions = [
    { icon: <Phone className="w-6 h-6" />, label: "Call", value: "+1 587 524 0800", href: "tel:+15875240800", color: "text-blue-600" },
    { icon: <MessageCircle className="w-6 h-6" />, label: "WhatsApp", value: "Chat with us", href: "https://wa.me/15875240800", color: "text-green-600" },
    { icon: <Mail className="w-6 h-6" />, label: "Email", value: "info@seabird", href: "mailto:info@seabirdimmigration.ca", color: "text-red-600" },
    { icon: <Globe className="w-6 h-6" />, label: "Website", value: "Visit Site", href: "https://seabirdimmigration.ca", color: "text-slate-700" },
    { icon: <MapPin className="w-6 h-6" />, label: "Location", value: "Edmonton, AB", href: "https://maps.google.com/?q=1004+Parsons+Road+SW+Unit+5,+Edmonton,+AB", color: "text-orange-600" },
    { icon: <CalendarClock className="w-6 h-6" />, label: "Book", value: "Consultation", href: "#book", color: "text-purple-600" },
  ];

  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-16 -mt-10 relative z-20">
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 md:grid-cols-3 gap-4"
      >
        {actions.map((action, i) => (
          <motion.a
            key={i}
            variants={item}
            href={action.href}
            target={action.href.startsWith('http') ? '_blank' : '_self'}
            rel="noopener noreferrer"
            aria-label={`Action: ${action.label}`}
            whileHover={{ y: -5, scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className="glass flex flex-col items-center justify-center p-6 rounded-3xl border transition-all hover:shadow-xl hover:bg-white/80 group"
          >
            <div className={`mb-3 p-3 rounded-2xl bg-white shadow-sm group-hover:scale-110 transition-transform ${action.color}`}>
              {action.icon}
            </div>
            <h3 className="font-bold text-slate-900 text-sm md:text-base">{action.label}</h3>
            <p className="text-xs text-slate-500 font-medium mt-1 truncate w-full text-center">{action.value}</p>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
