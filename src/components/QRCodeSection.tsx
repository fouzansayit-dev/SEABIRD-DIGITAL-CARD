import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';

export function QRCodeSection() {
  // Using window.location.href in production, but hardcoding for demo if needed.
  const currentUrl = "https://seabirdimmigration.ca"; 

  return (
    <section className="w-full py-24 px-4 bg-white relative">
      <div className="max-w-md mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-50 p-10 rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden"
        >
          {/* Subtle gradient glow behind QR */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[var(--primary)] rounded-full blur-[80px] opacity-20"></div>

          <h2 className="text-3xl font-extrabold text-slate-900 mb-2 relative z-10">Scan to Share</h2>
          <p className="text-slate-500 mb-8 font-medium relative z-10">Share this digital card instantly</p>

          <div className="bg-white p-4 rounded-3xl shadow-sm inline-block relative z-10 border border-slate-100">
            <QRCodeSVG 
              value={currentUrl}
              size={200}
              bgColor={"#ffffff"}
              fgColor={"#0F172A"}
              level={"Q"}
              includeMargin={false}
              imageSettings={{
                src: "https://seabirdimmigration.ca/wp-content/uploads/2023/10/Seabird-Logo-1.png",
                x: undefined,
                y: undefined,
                height: 40,
                width: 40,
                excavate: true,
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
