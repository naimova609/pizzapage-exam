import React from "react";
import Button from "./Button";
import Counter from "./Counter";

const Cards = ({ img, name }) => {
  return (
    <div className="bg-[#210A01] sm:w-[50%] rounded-2xl text-center shadow-2xl h-[500px] sm:h-[550px] sm:p-6 p-3">
      <img src={img} alt="" className="mx-auto relative bottom-[100px]" />
      <div className="relative bottom-[100px]">
        <h3 className="text-3xl font-bold">{name}</h3>
        <br />
        <p>
          Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...
        </p>
        <br />
        <div className="flex justify-between">
          <h3 className="border w-10 h-10 border-orange-500 rounded-full p-2">
            22
          </h3>
          <h3 className="border w-10 h-10 border-orange-500 rounded-full p-2">
            28
          </h3>
          <h3 className="border w-10 h-10 border-orange-500 rounded-full p-2">
            33
          </h3>
        </div>
        <br />
        <Button
          btnData="+ Ingredients"
          style="bg-transparent text-transparent bg-clip-text border-[1px] border-transparent [border-image:linear-gradient(to_right,#FFA229,#FF5924)_1] bg-gradient-to-r from-[#FFA229] to-[#FF5924] rounded-lg"
        />
      </div>
      <div className="relative bottom-[65px] md:bottom-[50px]">
        <div className="flex justify-between items-center">
          <h3 className="md:text-3xl text-xl font bold">
            8.35{" "}
            <span className="text-orange-500 relative bottom-[11px] right-1 sm:bottom-[10px] sm:right-1">
              $
            </span>
          </h3>
          <div>
            <Counter />
          </div>
        </div>
        <br />
        <Button
          btnData="Order Now"
          style="bg-gradient-to-r rounded-full w-full from-orange-500 to-amber-400"
        />
      </div>
    </div>
  );
};
export default Cards;