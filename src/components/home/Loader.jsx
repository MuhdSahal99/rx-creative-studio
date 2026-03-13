import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ setFinished }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCount((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => setFinished(false), 500);
                    return 100;
                }
                return prev + 1;
            });
        }, 30);
        return () => clearInterval(timer);
    }, [setFinished]);

    return (
        <motion.div
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: "circIn" }}
            className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
        >
            <div className="relative w-64 h-[2px] bg-white/10 overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${count}%` }}
                    className="h-full bg-brandPurple shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                />
            </div>
            <h2 className="mt-4 text-white font-mono text-4xl">{count}%</h2>
            <p className="text-white/40 uppercase tracking-[0.2em] mt-2 text-xs">Loading Studio...</p>
        </motion.div>
    );
}