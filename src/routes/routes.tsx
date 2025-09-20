import { createBrowserRouter } from "react-router";
// import Dashboard from "../pages/dashboard/dashboard";
import App from "../App";

// configure routes here 
export const router = createBrowserRouter([
    {
      path: "/",
      element: <App/>,
    },
  ]
);