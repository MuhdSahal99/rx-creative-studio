import { motion } from "framer-motion";

const services = [
    { id: "01", title: "Branding and Identity", desc: "Creating unique brand identities that make your business recognizable and memorable." },
    { id: "02", title: "Social Media Marketing", desc: "Growing your brand online through strategic content and targeted social media campaigns." },
    { id: "03", title: "Website Design & Development", desc: "Building modern, responsive websites that deliver seamless user experiences." },
    { id: "04", title: "Search Engine Optimization (SEO)", desc: "Optimizing your website to rank higher on search engines and attract organic traffic." },
    { id: "05", title: "Digital Advertising", desc: "Running targeted ad campaigns that drive traffic, leads, and measurable results." },
    { id: "06", title: "Brand Strategy & Consulting", desc: "Developing smart strategies that position your brand for long-term growth." }
];

export default function Services() {
    return (
        <section className="relative py-32 px-6 z-10">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="mb-20"
                >
                    <h2 className="text-white text-5xl font-bold mb-4">Our Services</h2>
                    <p className="text-gray-400 max-w-md">We offer comprehensive digital solutions.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="p-10 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl group hover:bg-brandPurple/10 transition-all duration-500"
                        >
                            <div className="flex justify-between items-start mb-12">
                                <span className="text-brandPurple font-mono text-xl">{service.id}</span>
                                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                                    ↗
                                </div>
                            </div>
                            <h3 className="text-white text-3xl font-bold mb-4">{service.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}