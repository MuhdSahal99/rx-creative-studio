export default function Footer() {
    return (
        <footer className="py-12 px-6 border-t border-white/5 bg-[#050505]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div>
                    <h2 className="text-white text-2xl font-bold mb-2">Let's build something remarkable together. </h2>
                    <p className="text-gray-500">UAE / OMAN / INDIA </p>
                </div>
                <div className="text-right">
                    <p className="text-brandPurple font-mono mb-1">+91 86069 77016 </p>
                    <p className="text-gray-400">rxcreativestudio.in </p>
                    <p className="text-gray-600 text-xs mt-4 uppercase tracking-widest">© 2026 RX Creative Studio</p>
                </div>
            </div>
        </footer>
    );
}