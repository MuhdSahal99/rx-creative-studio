import { motion } from "framer-motion";

const reasons = [
    {
        title: "Creative & Strategic Approach",
        desc: "We combine creativity with smart marketing strategies to deliver designs that not only look great but also perform."
    },
    {
        title: "Tailored Solutions",
        desc: "Every brand is unique, so we create customized solutions that match your business goals and audience."
    },
    {
        title: "Quality & Attention to Detail",
        desc: "We focus on premium quality and precision in every project to ensure your brand stands out."
    },
    {
        title: "Complete Digital Solutions",
        desc: "From branding to marketing and website development, we provide everything your brand needs to grow."
    },
    {
        title: "Client-Focused Process",
        desc: "We work closely with our clients to understand their vision and turn ideas into impactful results."
    },
    {
        title: "Reliable & Results Driven",
        desc: "Our goal is simple: help businesses build strong brands and achieve measurable growth."
    }
];

export default function WhyChooseUs() {
    return (
        <section className="py-24 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-white text-4xl font-bold mb-16 text-center">Why Choose Rx Creative Studio?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reasons.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-brandPurple/50 transition-colors"
                        >
                            <h3 className="text-brandPurple font-bold text-xl mb-4">{item.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}