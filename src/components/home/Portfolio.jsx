import { motion } from "framer-motion";

export default function Portfolio() {
    const projects = [
        { title: "Brand Identity Projects", category: "Branding", size: "col-span-2", desc: "Unique logos and brand identities crafted to build strong brands." },
        { title: "Website & E-commerce", category: "Development", size: "col-span-1", desc: "Modern, responsive stores built for performance." },
        { title: "Meta Advertising", category: "Marketing", size: "col-span-1", desc: "Targeted campaigns that drive traffic and leads." },
        { title: "Social Media Campaigns", category: "Creative", size: "col-span-2", desc: "Creative campaigns designed to boost engagement." }
    ];

    return (
        <section className="py-24 px-6 bg-[#050505]">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-white text-4xl font-bold mb-12">Portfolio Highlights </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 0.98 }}
                            className={`${project.size} relative rounded-3xl bg-white/5 border border-white/10 overflow-hidden group cursor-pointer`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                            <div className="absolute bottom-8 left-8 z-20">
                                <p className="text-brandPurple text-xs uppercase tracking-widest mb-2">{project.category}</p>
                                <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                            </div>
                            {/* Placeholder for project image/video */}
                            <div className="absolute inset-0 bg-brandPurple/10 group-hover:bg-brandPurple/20 transition-colors duration-500" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}