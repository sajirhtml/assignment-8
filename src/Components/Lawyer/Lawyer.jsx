import React from "react";
import { PiTrademarkRegisteredLight } from "react-icons/pi";
import { Link } from "react-router";

const Lawyer = ({ lawyer }) => {
  const { name, image, sector, license_number, years_experience } = lawyer;
  return (
    <div className="card card-side bg-base-100 shadow-sm p-6 text-left w-full">
      <figure>
        <img
          src={image}
          alt="Movie"
          className="h-[158px] w-[158px] rounded-2xl"
        />
      </figure>
      <div className="card-body">
        <div className="flex gap-2">
          <div className="badge badge-soft badge-success">Available</div>
          <div className="badge badge-soft badge-info">
            {years_experience}+ Years Experience
          </div>
        </div>
        <h2 className="card-title font-bold text-2xl">{name}</h2>
        <p className="text-lg text-[#0F0F0F60]">{sector}</p>
        <p className="flex items-center gap-1 text-[#0F0F0F90]">
          <PiTrademarkRegisteredLight />
          License No: {license_number}
        </p>
        <div className="card-actions justify-end">

            <Link to={`/lawyerDetails/${license_number}`} className="btn btn-outline btn-info text-[#176AE5] rounded-3xl w-full hover:text-white">
              View Details
            </Link>

        </div>
      </div>
    </div>
  );
};

export default Lawyer;