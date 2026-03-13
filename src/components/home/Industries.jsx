import { motion } from "framer-motion";

const industries = [
    {
        title: "Technology & Software",
        desc: "Modern website design, UI visuals, and marketing strategies tailored for tech businesses.",
        icon: "💻",
        gradient: "from-blue-500/20 to-purple-500/20"
    },
    {
        title: "Retail and E-commerce",
        desc: "Engaging visuals to boost product appeal and customer engagement.",
        icon: "🛍️",
        gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
        title: "Restaurants & Cafés",
        desc: "Designing attractive marketing campaigns and visuals that bring customers to your business.",
        icon: "🍽️",
        gradient: "from-orange-500/20 to-red-500/20"
    },
    {
        title: "Lifestyle and Fashion",
        desc: "High-impact branding, packaging design, and social media creatives that build strong presence.",
        icon: "✨",
        gradient: "from-pink-500/20 to-indigo-500/20"
    }
];

export default function Industries() {
    return (
        <section className="py-24 px-6 bg-[#050505]">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-white text-4xl font-bold mb-4">Industries We Serve</h2>
                    <p className="text-gray-400 max-w-2xl">
                        At RX Creative Studio, we specialize in crafting creative solutions tailored to a variety of industries. 
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {industries.map((industry, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative group overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br ${industry.gradient} p-8 hover:border-brandPurple/40 transition-all duration-500`}
                        >
                            <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                {industry.icon}
                            </div>
                            <h3 className="text-white text-xl font-bold mb-3">{industry.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                {industry.desc}
                            </p>

                            {/* Decorative line that grows on hover */}
                            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-brandPurple group-hover:w-full transition-all duration-700" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}