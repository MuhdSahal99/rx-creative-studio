import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Scene3D from "./components/home/Scene3D";
import CustomCursor from "./components/common/CustomCursor";
import Navbar from "./components/common/Navbar";
import Loader from "./components/home/Loader";
import Hero from "./components/home/Hero";
import Services from "./components/home/Services";
import Industries from "./components/home/Industries";
import Portfolio from "./components/home/Portfolio";
import Testimonials from "./components/home/Testimonials";
import Footer from "./components/common/Footer";
import WhyChooseUs from "./components/home/WhyChooseUs";
import Contact from "./components/home/Contact";

function App() {
    const [loading, setLoading] = useState(true);

    return (
        <main className="bg-background min-h-screen">
            <CustomCursor />
            <AnimatePresence mode="wait">
                {loading && <Loader key="loader" setFinished={setLoading} />}
            </AnimatePresence>

            {!loading && (
                <div className="relative">
                    <Scene3D /> {/* Fixed 3D background */}
                    <div className="relative z-10">
                        <Navbar />
                        <div id="hero"><Hero /></div>
                        <div id="services"><Services /></div>
                        <Industries />
                        <div id="portfolio"><Portfolio /></div>
                        <Testimonials />
                        <WhyChooseUs />
                        <Contact />
                        <Footer />
                    </div>
                </div>
            )}
        </main>
    );
}

export default App;