import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import {
  getBookedAppointment,
  removeBookedAppointment,
} from "../../utility/addToDB";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const MyBookings = () => {
  const data = useLoaderData();
  const [booked, setBooked] = useState([]);

  const refreshBookings = () => {
    if (!Array.isArray(data)) return;
    const storedBooked = getBookedAppointment() || [];
    const bookedList = data.filter((law) =>
      storedBooked.includes(law.license_number)
    );
    setBooked(bookedList);
  };

  const handleCancel = (license_number,name) => {
    removeBookedAppointment(license_number,name);
    refreshBookings();
  };

  useEffect(() => {
    refreshBookings();
  }, [data]);

  const chartData = booked.map((lawyer) => ({
    name: lawyer.name,
    fee: lawyer.fee,
  }));

  return (
    <div className="text-center">
      {booked.length > 0 && (
        <div style={{ width: "100%", height: 300 }} className="mb-16 mt-5">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="fee" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="my-16">
        <h1 className="font-bold text-4xl mb-4">My Today Appointments</h1>
        <p className="text-lg">
          Our platform connects you with verified, experienced Lawyers across
          various specialties — all at your convenience.
        </p>
      </div>

      {booked.length > 0 ? (
        booked.map((lawyer) => (
          <div
            key={lawyer.license_number}
            className="flex flex-col w-full m-4 shadow rounded-2xl"
          >
            <div className="card h-20 flex flex-row justify-between items-center p-6">
              <div className="flex flex-col gap-2">
                <p className="font-bold text-xl">{lawyer.name}</p>
                <p className="text-lg text-[#14141460]">{lawyer.sector}</p>
              </div>
              <p className="text-lg text-[#14141460]">
                Appointment Fee: {lawyer.fee} Taka
              </p>
            </div>
            <div className="border-t border-gray-300 border-dashed w-full"></div>
            <div className="card h-20">
              <button
                className="btn btn-outline btn-error flex items-center justify-center m-6 rounded-3xl hover:text-white text-[#FF0000]"
                onClick={() => handleCancel(lawyer.license_number,lawyer.name)}
              >
                Cancel Appointment
              </button>
            </div>
          </div>
        ))
      ) : (
        <Link
          to="/"
          className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
          Go back home
        </Link>
      )}
    </div>
  );
};

export default MyBookings;