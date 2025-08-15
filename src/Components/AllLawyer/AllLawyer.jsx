import React, { useState } from 'react';
import Lawyer from '../Lawyer/Lawyer';

const AllLawyer = ({ lawyers }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedLawyers = showAll ? lawyers : lawyers.slice(0, 6);

  return (
    <div className='text-center flex flex-col items-center justify-between gap-5 mt-24'>
      <h1 className='font-bold text-4xl'>Our Best Lawyers</h1>
      <p className='text-lg text-[#0F0F0F80]'>
        Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. 
        Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
      </p>

      <div className="grid grid-cols-2 gap-4 w-full">
        {displayedLawyers.map((lawyer) => (
          <Lawyer key={lawyer.license_number} lawyer={lawyer} />
        ))}
      </div>

      {!showAll && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="text-white bg-green-700 hover:bg-green-800 focus:outline-none 
                     focus:ring-4 focus:ring-green-300 font-medium rounded-full 
                     text-sm px-5 py-2.5 text-center me-2 mb-2 
                     dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
        >
          Show All Lawyer
        </button>
      )}
    </div>
  );
};

export default AllLawyer;