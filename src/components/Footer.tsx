export default function Footer() {
  return (
    <footer className="w-full py-16 px-12 flex flex-col md:flex-row justify-between items-center gap-8 bg-surface-container rounded-t-[4rem] mt-20">
      <div className="text-2xl font-black text-on-surface tracking-tighter font-headline">
        CuratorSaaS
      </div>
      
      <div className="flex flex-wrap justify-center gap-8">
        {["Privacy Policy", "Terms of Service", "Cookie Policy", "Contact"].map((link) => (
          <a 
            key={link}
            href="#" 
            className="text-[10px] uppercase tracking-widest text-on-surface-variant/60 hover:text-primary transition-colors font-bold"
          >
            {link}
          </a>
        ))}
      </div>

      <div className="text-[10px] uppercase tracking-widest text-on-surface-variant/50 font-bold">
        © 2024 CuratorSaaS. All rights reserved.
      </div>
    </footer>
  );
}
