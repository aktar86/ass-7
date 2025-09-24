import React from "react";

const Header = () => {
  return (
    <div className="navbar shadow-sm max-w-[1400px] mx-auto">
      <div className="flex-1">
        <a className="text-xl font-bold text-[24px]">CS — Ticket System</a>
      </div>

      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li>
            <a>Home</a>
          </li>
          <li>
            <a>FAQ</a>
          </li>
          <li>
            <a>Changelog</a>
          </li>
          <li>
            <a>Blog</a>
          </li>
          <li>
            <a>Download</a>
          </li>
          <li>
            <a>Contact</a>
          </li>
          <li>
            <button className="text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2] ml-3">+New Ticket</button>
          </li>
        </ul>
      </div>
    </div>
  );
};

// oct 04
// sep 30
// nov 3
// tanha 24


export default Header;
