import React from "react";
import group60 from "../assets/Group 60.png";
import topview from "../assets/top-view-pepperoni-pizza-with-mushroom-sausages-bell-pepper-olive-corn-black-wooden 1.png";

const Main1 = () => {
  return (
    <div className="sm:flex block gap-10 px-5 py-5 justify-center items-center">
      <img src={topview} className="sm:hidden block" alt="" />
      <div className="sm:w-[30%] w-[90%] m-auto text-start">
        <h1 className="text-4xl">About us</h1>
        <br />
        <p>
          In just a couple of years, we have opened 6 outlets in different
          cities: Kazan, Chelyabinsk, Ufa, Samara, Izhevsk, and in the future we
          plan to develop the network in other major cities of Russia.
        </p>
        <br />
        <img src={group60} alt="" />
        <br />
        <p>
          The kitchen of each point is at least: 400-500 sq. m. meters, hundreds
          of employees, smoothly performing work in order to receive / prepare /
          form / deliver customer orders on time.
        </p>
      </div>
      <img src={topview} className="mx-auto hidden sm:block" alt="" />
    </div>
  );
};

export default Main1;
