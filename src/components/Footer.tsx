import { Heart } from "lucide-react";
import lionLogo from "@/assets/home.jpeg";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <img
              src={lionLogo}
              alt="Bushtrackers Logo"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold">BUSHTRACKERS TEAM</span>
              <span className="text-sm opacity-90">We Serve to Conserve</span>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm opacity-90">
            <p>
              © 2025 Bushtrackers Volleyball Team — Powered by Kenya Born Free &
              Meru National Park
            </p>
          </div>

          {/* Motto */}
          <div className="flex flex-col items-center gap-2 text-sm opacity-90">
            <div className="flex items-center gap-2">
              <span>Building Communities</span>
              <Heart className="h-4 w-4 fill-current text-red-500" />
              <span>Protecting Wildlife</span>
            </div>

            {/* Developer Credit */}
            <p className="mt-3 text-center font-bold text-[16px] font-[Poppins]">
              <span className="text-[#0a66c2]">Dev By:</span>{" "}
              <span className="text-[#ff9900]">(FalconX Dev's)</span>{" "}
              <span className="text-black">EDWARD MUGAO</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
