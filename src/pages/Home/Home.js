import React from "react";
import Navbar from "../../components/Navbar";
import HeroSection from "../../components/Home/HeroSection";

const Home = () => {
    return (
        <div className="relative">
            <Navbar/>
            <HeroSection />
        </div>
    )
};

export default Home;