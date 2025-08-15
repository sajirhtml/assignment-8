import { createBrowserRouter } from "react-router-dom";
import Root from "../Pages/Root/Root";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import MyBookings from "../Pages/MyBookings/MyBookings";
import Blogs from "../Pages/Blogs/Blogs";
import LawyerDetails from "../Pages/LawyerDetails/LawyerDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => fetch("/lawyer-data.json").then(res => res.json()),
        Component: Home,
      },
      {
        path: "/myBookings",
        loader: async () => {
          try {
            const res = await fetch("/lawyer-data.json");
            if (!res.ok) return [];
            return await res.json();
          } catch (error) {
            console.error("Loader error:", error);
            return [];
          }
        },
        Component: MyBookings
      },
      {
        path: "/blogs",
        Component: Blogs
      },
      {
        path: "/lawyerDetails/:id",
        loader: () => fetch("/lawyer-data.json").then(res => res.json()),
        Component: LawyerDetails
      }
    ]
  }
]);