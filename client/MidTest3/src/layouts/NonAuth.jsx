import { Outlet } from "react-router-dom";
import React from "react";

const NonAuthLayout = () => {
  return (
    <div>
      <Outlet />
    </div>
  );
};
export default NonAuthLayout;
