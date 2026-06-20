export function Footer() {
  return (
    <footer className="w-full bg-[var(--dark)] text-slate-400 py-12 px-6 text-center border-t border-slate-800">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <h3 className="text-white font-bold text-xl mb-2">Seabird Immigration Consultancy Inc.</h3>
        <p className="text-sm">1004 Parsons Road SW Unit 5, Edmonton, AB T6X 0J4, Canada</p>
        <p className="text-sm">Phone: <a href="tel:+15875240800" className="hover:text-white transition-colors">+1 587 524 0800</a></p>
        <p className="text-sm">Email: <a href="mailto:info@seabirdimmigration.ca" className="hover:text-white transition-colors">info@seabirdimmigration.ca</a></p>
        <p className="text-sm mt-4">&copy; {new Date().getFullYear()} Seabird Immigration. All rights reserved.</p>
      </div>
    </footer>
  );
}
