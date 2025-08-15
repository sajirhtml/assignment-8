import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const BestLaw = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.7,
  });

  return (
    <div ref={ref} className="text-center my-[100px]">
      <h1 className="text-4xl font-bold mb-2">We Provide Best Law Services</h1>
      <p className="mb-10 text-lg text-gray-500 max-w-2xl mx-auto">
        Our platform connects you with verified, experienced Lawyers across
        various specialties — all at your convenience.
      </p>

      <div className="flex  gap-5 justify-center">

        <div className="card w-80 shadow-sm bg-slate-200 p-5 text-left">
          <div className="card-body">
            <img className="w-[50px]" src="success-doctor.png" alt="" />
            <h2 className="card-title text-5xl font-bold">
              {inView && <CountUp end={199} duration={4} />}+
            </h2>
            <p className="text-[#0F0F0F60]">Total Lawyers</p>
          </div>
        </div>

        <div className="card w-80 shadow-sm bg-slate-200 p-5 text-left">
          <div className="card-body">
            <img className="w-[50px]" src="success-review.png" alt="" />
            <h2 className="card-title text-5xl font-bold">
              {inView && <CountUp end={467} duration={4} />}+
            </h2>
            <p className="text-[#0F0F0F60]">Total Reviews</p>
          </div>
        </div>

        <div className="card w-80 shadow-sm bg-slate-200 p-5 text-left">
          <div className="card-body">
            <img className="w-[50px]" src="success-patients.png" alt="" />
            <h2 className="card-title text-5xl font-bold">
              {inView && <CountUp end={1900} duration={4} />}+
            </h2>
            <p className="text-[#0F0F0F60]">Cases Initiated</p>
          </div>
        </div>

        <div className="card w-80 shadow-sm bg-slate-200 p-5 text-left">
          <div className="card-body">
            <img className="w-[50px]" src="success-staffs.png" alt="" />
            <h2 className="card-title text-5xl font-bold">
              {inView && <CountUp end={300} duration={4} />}+
            </h2>
            <p className="text-[#0F0F0F60]">Total Staffs</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BestLaw;