import React from "react";
import aboutMe from "../../assets/About/About-me.png";
import { MoveRight } from "lucide-react";
export const AboutComponent = () => {
  return (
    <div className="text-white  overflow-hidden mt-20 items-center md:flex-wrap md:justify-center md:flex bg-gray-500/50 rounded-xl p-10 shadow-2xl lg:mx-20  m-10">
      <div>
        <h2 className="text-2xl md:text-4xl font-bold mb-2 text-center lg:text-center sm:text-center md:text-center ">
          About
        </h2>
        <div className="md:flex flex-wrap  flex-col  md:flex-row lg:flex-row items-center">
          <img className="w-110 sm:w-full md:w-70  lg:w-100 rounded-xl" src={aboutMe} />
            <div className="flex py-2  gap-8   text-center  lg:text-start sm:text-start md:text-start ">
              <span className="xl:w-130  md:w-70  lg:w-80  mx-4">
                <h1 className="text-2xl font-bold md:text-[xl] text-black ">
                  Full Stack Developer
                </h1>
                <p className="text-[15px] lg:text-[13px] xl:text-[15px]  md:text-[10px]">
                  I am a B. Tech graduate in Mechanical Engineering (2019) from
                  the College of Engineering Science and Technology. After
                  graduation, I developed a strong interest in software
                  development and transitioned into full-stack web development.
                  I have gained hands-on experience in building projects using
                  HTML, CSS, JavaScript, React, Node.js, Express.js, and
                  MongoDB. I am now looking for an opportunity to apply my
                  skills, continue learning, and contribute effectively as a
                  full-stack developer.{" "}
                </p>
              </span>
            </div>
        </div>
      </div>
    </div>
  );
};
