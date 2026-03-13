import { motion } from "framer-motion";

export default function Testimonials() {
    const feedback = [
        {
            text: "Working with rx creative studio has transformed our online presence. We've seen incredible results!",
            author: "Muhammed Sahal",
            role: "Co-founder, Intelligia AI"
        },
        {
            text: "RX Creative Studio delivered creative, professional designs that elevated our brand and helped us reach more clients!",
            author: "Muhammed Hanan",
            role: "Director, Taxpert GCC"
        }
    ];

    return (
        <section className="py-24 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-white text-4xl font-bold mb-16">Client Feedback </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {feedback.map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.02 }}
                            className="p-10 rounded-3xl bg-white/5 border border-white/10"
                        >
                            <p className="text-xl text-gray-300 italic mb-8">"{item.text}"</p>
                            <div>
                                <h4 className="text-white font-bold">{item.author}</h4>
                                <p className="text-brandPurple text-sm uppercase tracking-widest">{item.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}