import React from "react";
import App from "./../App";

const Hero = () => {
  return (
    <div className="hero bg-base-200 min-h-screen w-full">
      <img
        src="/public/premium_photo-1683309563514-aff14da6c40d.avif"
        alt="Hero asset"
        className="w-full max-w-md md:max-w-full h-full rounded-1xl object-cover shadow-2xl"
      />
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">Hello there</h1>
          <p className="py-6 text-2xl">
            The productivity system that helps professionals structure their
            week, track progress, and reclaim hours of lost time every single
            day.
          </p>
          <h1 className="text-5xl  ">Please SingUp...</h1>
        </div>
      </div>
    </div>
  );
};

export default Hero;
