import React from "react";
import group46 from "../assets/Group 46.png";
const Footer = () => {
  return (
    <div className="bg-[#170A00] p-8 md:p-15">
      <div className=" sm:flex block justify-start gap-30 text-white">
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 font-bold text-2xl ">
          pizzashop
        </h2>
        <br />
        <div className="flex gap-30">
          <div>
            <h4 className="font-bold">Home</h4>
            <br />
            <div className="text-[gray] font-light">
              <p>To Order</p>
              <p>About us</p>
              <p>Events</p>
              <p>Menu</p>
            </div>
          </div>
          <div>
            <h4 className="font-bold">Events</h4>
            <br />
            <div className="text-[gray] font-light">
              <p>3 Pizza 1 Free Coffee</p>
              <p>2 Pizza for 1 Price</p>
              <p>Kitchen Tour</p>
            </div>
          </div>
        </div>
        <br />
        <div className="flex gap-30">
          <div>
            <h4 className="font-bold">Menu</h4>
            <br />
            <div className="text-[gray] font-light">
              <p>Show All</p>
              <p>Seaproducts</p>
              <p>Vegan</p>
              <p>Meat</p>
            </div>
          </div>
          <div>
            <h4 className="font-bold">About Us</h4>
            <br />
            <div className="text-[gray] font-light">
              <p>Our History</p>
              <p>Why We?</p>
            </div>
          </div>
        </div>
      </div>
      <br />
      <br />
      <div className="flex justify-between items-center">
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 font-bold text-xl ">
          +7 (937) 333-55-33
        </h2>
        <img src={group46} alt="" />
      </div>
    </div>
  );
};
export default Footer;
