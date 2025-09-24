import React from "react";

const Footer = () => {
  return (
    <div className="max-w-[1400px] mx-auto">
      <div className=" grid grid-cols-6 gap-3 text-white bg-black py-10">
        <div className="col-span-2 p-2 space-y-2">
          <h3 className="font-semibold text-2xl">CS-Ticket System</h3>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed vitae
            cupiditate illo ullam voluptatem veritatis iste, voluptates aliquid
            quibusdam, nemo enim sit esse praesentium illum sint id,
            perspiciatis necessitatibus deleniti?
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-2xl mb-2">Company</h3>
          <ul className="space-y-2">
            <li>About US</li>
            <li>Our Mission</li>
            <li>Contact Saled</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-2xl mb-2">Service</h3>
          <ul className="space-y-2">
            <li>Productus & Services</li>
            <li>Customer Stories</li>
            <li>Download Apps</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-2xl mb-2 ">Information</h3>
          <ul className="space-y-2">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Join Us</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-2xl mb-2 space-y-2">Social Links</h3>
          <ul className="space-y-2">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Join Us</li>
          </ul>
        </div>
      </div>

      <div className="bg-black text-white p-10 border-t border-[#E5E7EB]">
        <p className="text-center">© 2025 CS — Ticket System. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
