
export default function Footer() {
    return (
        <footer id="contact" className="px-6 lg:px-12 py-24 flex flex-col md:flex-row justify-between items-start gap-12 bg-background">
            <div>
                <div className="text-2xl font-medium tracking-tight text-foreground mb-4">JM Architects</div>
                <p className="text-subtle font-light max-w-[34ch] text-sm leading-relaxed">
                    Architecture, urban planning, and interior execution practice based in Tirana, Albania.
                </p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
                <span className="text-subtle uppercase tracking-widest text-[10px] mb-2 font-medium">Contact</span>
                <a href="mailto:contact@jmarchitects.com" className="hover:text-accent transition-colors">contact@jmarchitects.com</a>
                <a href="tel:+1234567890" className="hover:text-accent transition-colors">+1 (234) 567 890</a>
                <a href="https://instagram.com/jm__architects" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors mt-2">Instagram</a>
            </div>
        </footer>
    );
}
