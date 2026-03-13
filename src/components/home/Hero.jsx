import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center px-6">
            {/* Animated Glow Backdrop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brandPurple/20 blur-[140px] rounded-full" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="relative z-10 text-center"
            >
                <span className="text-brandPurple border border-brandPurple/30 px-4 py-1 rounded-full text-xs uppercase tracking-widest mb-6 inline-block">
                    RX Creative Studio
                </span>
                <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 leading-tight">
                    We Engineer <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandPurple to-brandPink">
                        Brand Gravity 
                    </span>
                </h1>
                <p className="text-gray-400 max-w-xl mx-auto text-lg mb-10">
                    A forward-thinking digital marketing and branding studio dedicated to building powerful identities.
                </p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-black px-10 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all"
                >
                    Start Your Project
                </motion.button>
            </motion.div>
        </section>
    );
}