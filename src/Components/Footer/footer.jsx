import React from "react";
import { DiGithub } from "react-icons/di";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export const FooterComponent = () => {
  return (

    <div className="bg-[#465697] flex h-[260px]  justify-around items-center">
      <div className="text-white p-8">
        <h1 className="font-bold text-2xl lg:text-6xl hover:text-black/50">Contact</h1>
        <h3 className="font-light text-sm lg:text-xl text-center">
          Feel Free to reach out
        </h3>
      </div>
      <ul className="text-sm p-5 text-white lg:text-xl">
        <li className="">
          <a href="" className="flex gap-2 items-center underline">
            <SiGmail size={20} className="hover:scale-125"/>
            abc@gmail.com
          </a>
        </li>
        <li className="">
          <a href="" className="flex gap-2 items-center underline">
            <FaGithub size={20}className="hover:scale-125" />
            abhishek
          </a>
        </li>
      </ul>
    </div>

  );
};
