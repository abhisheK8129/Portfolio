import { useState } from "react";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const ContactMe = () => {
  const [open, setOpen] = useState(true); // you can make this true when you navigate
  const navigate = useNavigate()
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent className="bg-[#0c0e19] text-white">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-2xl font-bold text-center">
            Get in Touch
          </AlertDialogTitle>
        </AlertDialogHeader>

        <div className="flex flex-col gap-3 mt-4 text-center">
          <a
            href="mailto:yourname@gmail.com"
            className="text-blue-400 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            📧 Email Me
          </a>
          <a
            href="https://linkedin.com/in/your-profile"
            className="text-blue-400 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            💼 LinkedIn
          </a>
          <a
            href="https://github.com/yourusername"
            className="text-blue-400 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            🧠 GitHub
          </a>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel onClick={()=> navigate('/')} className='text-black'>Close</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
