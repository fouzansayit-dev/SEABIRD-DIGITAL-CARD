import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, Globe, MapPin, Download } from 'lucide-react';
import { SciFiScene } from './components/SciFiScene';

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/seabirdimmigrationcanada/',
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zm15.11 13.02h-3.56v-5.6c0-1.34-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.7H9.33V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29z"/>
      </svg>
    ),
    bg: 'bg-[#0a66c2]/10 hover:bg-[#0a66c2]',
    text: 'text-[#0a66c2] hover:text-white',
    border: 'border-[#0a66c2]/20'
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/seabirdimmigrationconsultancy/',
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    bg: 'bg-[#1877f2]/10 hover:bg-[#1877f2]',
    text: 'text-[#1877f2] hover:text-white',
    border: 'border-[#1877f2]/20'
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/seabirdimmigrationconsultancy/',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    ),
    bg: 'bg-[#e1306c]/10 hover:bg-[#e1306c]',
    text: 'text-[#e1306c] hover:text-white',
    border: 'border-[#e1306c]/20'
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@seabirdcanada',
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    bg: 'bg-[#ff0000]/10 hover:bg-[#ff0000]',
    text: 'text-[#ff0000] hover:text-white',
    border: 'border-[#ff0000]/20'
  },
  {
    name: 'X',
    href: 'https://x.com/seabirdcanada',
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    bg: 'bg-black/5 hover:bg-black',
    text: 'text-slate-800 hover:text-white',
    border: 'border-black/10'
  }
];

export default function App() {
  const handleSaveContact = () => {
    const vcard = `BEGIN:VCARD\nVERSION:3.0\nN:Immigration;Seabird;;;\nFN:Seabird Immigration\nORG:Seabird Immigration Consultancy Inc.\nTITLE:Licensed Immigration Consultants\nTEL;TYPE=WORK,VOICE:+15875240800\nEMAIL;TYPE=WORK:info@seabirdimmigration.ca\nURL:https://seabirdimmigration.ca\nADR;TYPE=WORK:;;1004 Parsons Road SW Unit 5;Edmonton;Alberta;T6X 0J4;Canada\nEND:VCARD`;
    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Seabird_Immigration.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="fixed inset-0 w-full h-[100dvh] overflow-hidden bg-slate-50 flex items-center justify-center p-4 font-[family-name:var(--font-sans)]">

      {/* Immersive Vibrant Ambient Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-80">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-10%] w-[120vw] h-[120vw] md:w-[60vw] md:h-[60vw] rounded-full bg-gradient-to-tr from-cyan-300 via-blue-400 to-purple-400 blur-[100px] opacity-60"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.05, 1] }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-20%] w-[120vw] h-[120vw] md:w-[70vw] md:h-[70vw] rounded-full bg-gradient-to-bl from-rose-300 via-fuchsia-400 to-indigo-400 blur-[120px] opacity-50"
        />
      </div>

      {/* Main Minimalistic Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full h-full max-w-[420px] bg-white/70 backdrop-blur-3xl rounded-[2rem] shadow-[0_8px_40px_-12px_rgba(0,0,0,0.15)] border border-white/80 flex flex-col overflow-hidden"
      >

        {/* TOP SECTION: 3D Interactive Scene */}
        <div className="w-full flex-1 min-h-[45%] relative flex flex-col items-center justify-center shrink-0">

          <div className="absolute top-8 w-full flex justify-center z-20 pointer-events-none">
            <div className="flex flex-col items-center">
              <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-800">
                Seabird Immigration
              </h1>
              <p className="text-[10px] uppercase tracking-widest font-bold text-fuchsia-500 mt-1">
                Licensed Consultants
              </p>
            </div>
          </div>

          <div className="w-full h-full absolute inset-0">
            <SciFiScene />
          </div>
        </div>

        {/* BOTTOM SECTION: Minimalistic Actions */}
        <div className="w-full shrink-0 p-6 md:p-8 bg-white/60 backdrop-blur-xl flex flex-col justify-end z-20 border-t border-slate-100/50">

          <div className="w-full mx-auto flex flex-col gap-4">

            {/* Vibrant Quick Actions Grid */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { icon: <Phone strokeWidth={2.5} className="w-5 h-5" />, href: "tel:+15875240800", label: "Call", bg: "bg-blue-50/80", text: "text-blue-600", border: "border-blue-100", hover: "hover:bg-blue-100 hover:text-blue-700" },
                { icon: <MessageCircle strokeWidth={2.5} className="w-5 h-5" />, href: "https://wa.me/15875240800", label: "WhatsApp", bg: "bg-emerald-50/80", text: "text-emerald-600", border: "border-emerald-100", hover: "hover:bg-emerald-100 hover:text-emerald-700" },
                { icon: <Mail strokeWidth={2.5} className="w-5 h-5" />, href: "mailto:info@seabirdimmigration.ca", label: "Email", bg: "bg-rose-50/80", text: "text-rose-600", border: "border-rose-100", hover: "hover:bg-rose-100 hover:text-rose-700" },
                { icon: <Globe strokeWidth={2.5} className="w-5 h-5" />, href: "https://seabirdimmigration.ca", label: "Website", bg: "bg-indigo-50/80", text: "text-indigo-600", border: "border-indigo-100", hover: "hover:bg-indigo-100 hover:text-indigo-700" },
              ].map((action, i) => (
                <a key={i} href={action.href} target={action.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className={`flex flex-col items-center justify-center gap-2 p-3 ${action.bg} ${action.text} rounded-2xl transition-all duration-300 ${action.hover} active:scale-95 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border ${action.border}`}>
                  <div>{action.icon}</div>
                  <span className="text-[10px] font-bold tracking-wide">{action.label}</span>
                </a>
              ))}
            </div>

            {/* Address Row */}
            <a href="https://maps.google.com/?q=1004+Parsons+Road+SW+Unit+5,+Edmonton" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full p-4 bg-fuchsia-50/50 rounded-2xl border border-fuchsia-100 hover:bg-fuchsia-50 transition-all active:scale-[0.98] group shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
              <div className="text-fuchsia-500 group-hover:text-fuchsia-600 transition-colors"><MapPin strokeWidth={2.5} className="w-5 h-5" /></div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-800">Head Office</span>
                <span className="text-xs font-semibold text-slate-600 mt-0.5">1004 Parsons Rd SW Unit 5, Edmonton</span>
              </div>
            </a>

            {/* Social Media Links Row */}
            <div className="flex justify-between items-center gap-2 mt-1">
              {SOCIAL_LINKS.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.name}
                  className={`flex-1 flex items-center justify-center p-3 rounded-2xl ${social.bg} ${social.text} border ${social.border} transition-all duration-300 active:scale-95 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]`}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Save Contact Button */}
            <button
              onClick={handleSaveContact}
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-fuchsia-500 text-white rounded-2xl font-bold text-xs tracking-wide hover:opacity-90 active:scale-[0.98] transition-all shadow-md shadow-indigo-500/20"
            >
              <Download strokeWidth={2.5} className="w-3.5 h-3.5" />
              Save Contact
            </button>

          </div>

        </div>

      </motion.div>
    </main>
  );
}
