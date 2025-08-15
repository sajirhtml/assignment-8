import React from "react";
import { PiTrademarkRegisteredLight } from "react-icons/pi";
import { Link, useLoaderData, useParams } from "react-router";
import { AiOutlineInfoCircle } from "react-icons/ai";
import { addBookedAppointment } from "../../utility/addToDB";

const LawyerDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const lawyer = data.find((law) => String(law.license_number) === id);
  const {
    name,
    image,
    sector,
    license_number,
    years_experience,
    availability,
    fee,
  } = lawyer;

  const handleBooking = (license_number,name) =>{
    addBookedAppointment(license_number,name);
  }

  return (
    <div>
      <div className="card w-full bg-slate-300 text-black my-8">
        <div className="card-body items-center text-center m-[72px]">
          <h2 className="card-title text-4xl font-bold mb-5">
            Lawyer’s Profile Details
          </h2>
          <p className="text-lg w-full text-[#14141470]">
            A lawyer’s profile details showcase their expertise, experience,
            specialization, availability, and professional credentials, helping
            clients choose the right legal representative.
          </p>
        </div>
      </div>

      <div className="card card-side bg-base-100 shadow-sm p-6 text-left w-full mb-8">
        <figure>
          <img
            src={image}
            alt="Movie"
            className="h-[308px] w-[308px] rounded-2xl"
          />
        </figure>
        <div className="card-body flex-col gap-4">
          <div className="flex gap-2">
            <div className="badge badge-soft badge-success text-[#09982F] bg-[#09982F10]">
              Available
            </div>
            <div className="badge badge-soft badge-info">
              {years_experience}+ Years Experience
            </div>
          </div>
          <h2 className="card-title font-bold text-4xl">{name}</h2>
          <div className="flex w-4/12">
            <p className=" text-[#0F0F0F60]">{sector}</p>
            <p className="flex items-center gap-1 text-[#0F0F0F90]">
              <PiTrademarkRegisteredLight />
              License No: {license_number}
            </p>
          </div>
          <div>
            <span className="font-bold text-lg text-[#14141470]">
              Availability
            </span>{" "}
            {availability.map((day) => (
              <div className="badge badge-soft badge-warning ml-2">{day}</div>
            ))}
          </div>
          <p className="font-bold text-lg text-[#14141470]">
            Consultation Fee: <span className="text-green-600">Taka:{fee}</span>
          </p>
        </div>
      </div>

      <div className="shadow-sm rounded-xl mb-8">
        <div className="flex w-full flex-col">
          <div className="card font-bold rounded-box grid h-10 place-items-center text-2xl mb-4">
            Book an Appointment
          </div>

          <div className="border-t border-gray-300 border-dashed w-full"></div>

          <div className="card rounded-box grid h-10 place-items-center">
            <div className="flex justify-between w-full px-10">
              <h1 className="font-bold text-xl">Availability</h1>
              <div className="badge badge-soft badge-success text-[#09982F] bg-[#09982F10]">
                Lawyer Available Today
              </div>
            </div>
          </div>

          <div className="divider"></div>

          <div className="text-center flex-col items-center w-full px-6 pb-5 gap-3 ">
            <div className="badge badge-soft badge-warning ml-2 mb-3 p-3">
              {" "}
              <AiOutlineInfoCircle></AiOutlineInfoCircle> Due to high patient
              volume, we are currently accepting appointments for today only. We
              appreciate your understanding and cooperation.
            </div>
            <Link to="/myBookings">
            <button
              type="button"
              class="text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-full px-5 py-2.5 text-center me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800 w-full
          text-xl"
                onClick={() => handleBooking(license_number,name)}
            >
              Book Appointment Now
            </button>
            </Link>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerDetails;
