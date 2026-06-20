import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

export function SaveContact() {
  const generateVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
N:Immigration;Seabird;;;
FN:Seabird Immigration
ORG:Seabird Immigration Consultancy Inc.
TITLE:Licensed Immigration Consultants
TEL;TYPE=WORK,VOICE:+15875240800
EMAIL;TYPE=WORK:info@seabirdimmigration.ca
URL:https://seabirdimmigration.ca
ADR;TYPE=WORK:;;1004 Parsons Road SW Unit 5;Edmonton;Alberta;T6X 0J4;Canada
NOTE:Your Trusted Partner for Canadian Immigration
END:VCARD`;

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
    <section className="w-full py-16 px-4 bg-slate-50 flex justify-center pb-32">
      <motion.button
        onClick={generateVCard}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="flex items-center justify-center gap-3 bg-[var(--primary)] hover:bg-[#b01e1e] text-white w-full max-w-md py-5 rounded-[2rem] font-bold text-xl shadow-2xl shadow-[var(--primary)]/30 transition-colors"
      >
        <Download className="w-6 h-6" />
        SAVE CONTACT TO PHONE
      </motion.button>
    </section>
  );
}
