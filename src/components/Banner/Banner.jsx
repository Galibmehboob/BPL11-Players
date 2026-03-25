import React from 'react';
import heroImg from "../../assets/bg-shadow.png";
import logoImg from "../../assets/banner-main.png";

const Banner = () => {
    return (


        <div className="w-11/12 mx-auto h-125 flex items-center justify-center bg-black relative overflow-hidden rounded-2xl">

            {/* Background Image */}
            <img
                src={heroImg}
                alt="Cricket Hero"
                className="absolute inset-0 w-full h-full object-cover opacity-100"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-black/40"></div>

            {/* Content */}
            <div className="relative z-10 text-center px-4">

                {/* Logo */}
                <div className="flex justify-center mb-6">

                    <img src={logoImg} alt="" />
                </div>

                {/* Heading */}
                <h1 className="text-white text-3xl md:text-5xl font-bold mb-4">
                    Assemble Your Ultimate Dream 11 Cricket Team
                </h1>

                {/* Subtext */}
                <p className="text-gray-300 text-lg mb-6">
                    Beyond Boundaries Beyond Limits
                </p>

                {/* Button */}
                <button className="bg-lime-400 hover:bg-lime-300 text-black font-semibold px-6 py-3 rounded-xl shadow-lg transition duration-300">
                    Claim Free Credit
                </button>
            </div>
        </div>
    );
};

export default Banner;