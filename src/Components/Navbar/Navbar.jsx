import React, { useState } from 'react'
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Button } from '../ui/button';
import { Menu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const NavbarComponent = () => {
  const [menu,openMenu] = useState(false)
  const [showMenu,setShowMenu] = useState(true)
  const [openSheet,setOpenSheet] = useState(false)
  const navigate = useNavigate()

  // to close the sheet when you click on a link
  const close = () =>{
    setOpenSheet(false)
  }
  
  return (
    <nav className="flex flex-wrap fixed  justify-between px-5 md:px-10 md:items-center  w-full  text-white">
      <span onClick={()=> navigate('/')} className="cursor-pointer text-2xl mt-3 tracking-wide font-bold">Portfolio</span>
      <ul
        className={`flex ${
          menu ? "block" : "hidden"
        } py-2 mt-5 font-semibold  bg-transparent md:static gap-10 md:flex  md:border-none text-center  rounded-xl`}
      >
        <li className=" hover:scale-105 text-[18px] transition-all  duration-300 p-1 md:p-0">
          <Link to="/">Home</Link>
        </li>
        <li className="text-[18px] hover:scale-105 transition-all  duration-300 p-1 md:p-0">
          <Link to="/about">About me</Link>
        </li>
        <li className="text-[18px] hover:scale-105   transition-all  duration-300 p-1 md:p-0">
          <Link to="/skills">Skills</Link>
        </li>
        <li className="text-[18px]  hover:scale-105  transition-all  duration-300 p-1 md:p-0">
          <Link to="/project">Projects</Link>
        </li>
        
      </ul>

      {showMenu ? (
        <div className="lg:hidden p-2 md:hidden sm:block">
          <Sheet open={openSheet} onOpenChange={setOpenSheet}>
            <SheetTrigger asChild>
              <Button
                size="icon"
                variant="outline"
                className="lg:hidden   border-none cursor-pointer"
              >
                <Menu className="text-black" />
              </Button>
            </SheetTrigger>
            <SheetContent
              className="text-center bg-black text-white w-full py-10 px-3"
              side="left"
            >
              <li className=" text-[18px] transition-all  duration-300 p-1 md:p-0">
                <Link to="/" onClick={close}>Home</Link>
              </li>
              <li className="text-[18px]  transition-all  duration-300 p-1 md:p-0">
                <Link to="/about"  onClick={close}>About me</Link>
              </li>
              <li className="text-[18px]  transition-all  duration-300 p-1 md:p-0">
                <Link to="/skills"  onClick={close}>Skills</Link>
              </li>
              <li className="text-[18px]  transition-all  duration-300 p-1 md:p-0">
                <Link to="/project"  onClick={close}>Projects</Link>
              </li>
          
            </SheetContent>
          </Sheet>
        </div>
      ) : null}
    </nav>
  );
}
