import React from "react";
import { ArrowUp } from "lucide-react";
const Hero = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center gap-4 h-[calc(100vh-78px)]">
      <div className="text-6xl font-bold w-[40%] text-center">
        Lorem ipsum amet consectetur ?
      </div>
      <div className="text-red-900">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quam voluptate
        consequatur dolores.
      </div>
      <div className="w-full flex justify-center ">
        <div className="w-[60%] relative">
           <textarea className=" text-[15px] focus:outline-none w-full h-20 resize-none border-2 border-amber-50 rounded-xl p-3 shadow-black shadow-2xl"/>
        <button className="p-2 bg-black rounded-full w-8.75 h-8.75 text-xs text-amber-50 absolute right-2 top-5 flex justify-center items-center"><ArrowUp /></button>
        </div>
       
      </div>
    </div>
  );
};

export default Hero;
