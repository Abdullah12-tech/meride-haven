import { Home, FileText, Headphones, User } from "lucide-react";
import LogoImage from "../../../public/images/images/meriden-logo.png"
const Sidebar = () => {
  const navItems = [
    { label: "Home", icon: <Home size={18} />, active: true },
    { label: "Bookings", icon: <FileText size={18} /> },
    { label: "Support", icon: <Headphones size={18} /> },
    { label: "Profile", icon: <User size={18} /> },
  ];

  return (
    <div className="hidden md:flex flex-col h-full">
      {/* Top Section (Logo + Nav) */}
      <div>
        {/* Logo */}
        <div className="flex justify-center">
          <img src={LogoImage} alt="Logo" className="w-[150px] h-32" />
        </div>

        {/* Navigation */}
        <nav className="flex md:flex-col gap-1 px-2">
          {navItems.map((item, index) => (
            <button
              key={index}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium w-full text-left
                ${item.active ? "bg-blue-100 text-blue-600" : "text-gray-500 hover:bg-gray-100"}
              `}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Bottom Section (User Profile) */}
      <div className="mt-auto flex items-center gap-3 p-4 border-t">
        <img
          src="https://via.placeholder.com/40"
          alt="User"
          className="w-8 h-8 rounded-full"
        />
        <div>
          <p className="text-sm font-medium">Adebayo Akinlabi</p>
          <p className="text-xs text-gray-500">xyz@meridehaven.com</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
