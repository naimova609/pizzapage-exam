import React from "react";
import Cards from "./Cards";
import pizza from "../assets/1617249653_40-p-pitstsa-na-belom-fone-krasivo-51 1.png";
import rectangle13 from "../assets/Rectangle 13.png";
import "../App.css";

const Menu = () => {
  return (
    <>
      <div className="sm:flex block justify-center items-center gap-5 px-5">
        <div className="flex justify-center gap-5 md:gap-10">
          <Cards img={pizza} name="Italian" />
          <Cards img={pizza} name="Italian" />
        </div>
        <br />
        <br />
        <br />
        <br />
        <div className="flex justify-center gap-5 md:gap-10">
          <Cards img={pizza} name="Italian" />
          <Cards img={pizza} name="Italian" />
        </div>
      </div>
      <div
        className="main1 sm:w-[1440px] rounded-3xl text-center items-center flex justify-center text-2xl"
        style={{ backgroundImage: `url(${rectangle13})` }}
      >
        <h3>MOST POPULAR PIZZA</h3>
      </div>
      <br />
      <br />
      <div className="sm:flex block justify-center items-center gap-5 px-5">
        <div className="flex justify-center gap-5 md:gap-10">
          <Cards img={pizza} name="Italian" />
          <Cards img={pizza} name="Italian" />
        </div>
        <br />
        <br />
        <br />
        <br />
        <div className="flex justify-center gap-5 md:gap-10">
          <Cards img={pizza} name="Italian" />
          <Cards img={pizza} name="Italian" />
        </div>
      </div>
    </>
  );
};

export default Menu;