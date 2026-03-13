import { motion } from "framer-motion";

export default function Navbar() {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-black/20 border-b border-white/5"
        >
            <div className="text-white font-bold text-xl tracking-tighter cursor-pointer" onClick={() => scrollToSection('hero')}>
                RXCREATIVE<span className="text-brandPurple">STUDIO</span>
            </div>
            <div className="hidden md:flex gap-8 text-gray-400 text-sm uppercase tracking-widest">
                <button onClick={() => scrollToSection('hero')} className="hover:text-white transition-colors">Home</button>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Services</button>
                <button onClick={() => scrollToSection('portfolio')} className="hover:text-white transition-colors">Portfolio</button>
            </div>
            <button
                onClick={() => scrollToSection('contact')}
                className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full border border-white/10 text-xs transition-all"
            >
                LET'S TALK
            </button>
        </motion.nav>
    );
}