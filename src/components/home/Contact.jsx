import { motion } from "framer-motion";

export default function Contact() {
    const formId = "mvzwrjov";

    return (
        <section id="contact" className="py-24 px-6 bg-[#050505]">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left Side: Brand Identity */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="flex flex-col justify-center"
                    >
                        <h2 className="text-white text-5xl font-bold mb-6">
                            RXCREATIVE<span className="text-brandPurple">STUDIO</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 max-w-md">
                            We Engineer Brand Gravity. Let's build something remarkable together.
                        </p>

                        <div className="space-y-6">
                            <div>
                                <p className="text-brandPurple text-xs uppercase tracking-[0.2em] mb-1">Our Presence</p>
                                <p className="text-white">UAE / OMAN / INDIA </p>
                            </div>
                            <div>
                                <p className="text-brandPurple text-xs uppercase tracking-[0.2em] mb-1">Direct Line</p>
                                <p className="text-white">+91 8606977016 </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Enhanced Lead Generation Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-[2.5rem] backdrop-blur-xl"
                    >
                        <form action={`https://formspree.io/f/${formId}`} method="POST" className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-2">Full Name</label>
                                    <input name="name" type="text" required placeholder="Name" className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brandPurple outline-none transition-all" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-2">Company Name</label>
                                    <input name="company" type="text" placeholder="Your Business" className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brandPurple outline-none transition-all" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-2">Email Address</label>
                                    <input name="email" type="email" required placeholder="Email" className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brandPurple outline-none transition-all" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs uppercase tracking-widest text-gray-500 ml-2">Contact Number</label>
                                    <input name="phone" type="tel" required placeholder="Phone Number" className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brandPurple outline-none transition-all" />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs uppercase tracking-widest text-gray-500 ml-2">Required Service</label>
                                <select name="service" className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brandPurple outline-none transition-all appearance-none">
                                    <option>Branding and Identity </option>
                                    <option>Website Design & Development </option>
                                    <option>Social Media Marketing </option>
                                    <option>Digital Advertising </option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs uppercase tracking-widest text-gray-500 ml-2">Message</label>
                                <textarea name="message" rows="3" required placeholder="Tell us about your project..." className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brandPurple outline-none transition-all" />
                            </div>

                            <button type="submit" className="w-full bg-brandPurple hover:bg-brandPurple/80 text-white font-bold py-5 rounded-2xl transition-all uppercase tracking-[0.2em] text-xs shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}