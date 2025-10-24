import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./component/header/header.jsx";
import Footer from "./component/footer/footer.jsx";

function Layout() {
  return (
    <>
      <Header />
      {/* This is where your child routes (Home, About, Contact) will be rendered */}
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
