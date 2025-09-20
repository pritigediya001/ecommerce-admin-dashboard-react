import React from "react";

const dashboard = React.lazy(
  () => import("../pages/dashboard/dashboard")
);

export { dashboard };
