import React from "react";
import Vector_1 from "../../assets/vector1.png";
import Vector_2 from "../../assets/vector2.png";

const Banner = () => {
  return (
    <div className="max-w-[1400px] mx-auto border-2 mt-10 grid grid-cols-2 text-white gap-5">
      <div
        className="h-[300px] w-full flex items-center justify-center flex-col rounded-2xl text-white"
        style={{
          backgroundImage: `url(${Vector_1}), url(${Vector_2}), linear-gradient(to right, #632EE3, #9F62F2)`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "left center, right center, center",
          backgroundSize: "auto auto, auto auto, cover",
        }}
      >
        <p className="text-[24px] mb-2">In-Progress</p>
        <h1 className="text-3xl font-bold">0</h1>
      </div>

      <div className="h-[300px] flex items-center justify-center flex-col rounded-2xl bg-gradient-to-r from-[#54CF68] to-[#00827A]">
        <p className="text-[24px] mb-2">Resolved</p>
        <h1 className="text-3xl font-bold">0</h1>
      </div>
    </div>
  );
};

export default Banner;
