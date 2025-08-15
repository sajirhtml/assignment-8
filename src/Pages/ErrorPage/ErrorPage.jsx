import React from "react";
import { Link } from "react-router";
import Navbar from "../../Components/Header/Navbar";

const ErrorPage = () => {
  return (
    <>
    <Navbar className="max-w-5/6 mx-auto"></Navbar>
    <div class="text-center mt-50 flex-col items-center">
      <p class="font-semibold text-indigo-600 text-2xl">404</p>
      <h1 class="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">
        Page not found
      </h1>
      <p class="mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
        Sorry, we couldn’t find the page you’re looking for.
      </p>
      <div class="mt-10 flex items-center justify-center gap-x-6">
        <Link
          to="/"
          class="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Go back home
        </Link>
      </div>
    </div>
    </>
  );
};

export default ErrorPage;