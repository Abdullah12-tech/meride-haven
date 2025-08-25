import { Home, FileText, Headphones, User } from "lucide-react";

const Sidebar = ({ logo, navItems, user }) => {
  return (
    <div className="flex flex-col justify-between h-screen w-60 bg-white border-r">
      {/* Logo */}
      <div className="flex items-center justify-center py-6">
        <img src={logo} alt="Logo" className="h-12" />
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 px-2">
        {navItems.map((item, index) => (
          <button
            key={index}
            className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium
              ${item.active ? "bg-blue-100 text-blue-600" : "text-gray-500 hover:bg-gray-100"}
            `}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      {/* User Profile */}
      <div className="flex items-center gap-3 p-3 border-t">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-8 h-8 rounded-full"
        />
        <div className="flex flex-col">
          <span className="text-sm font-medium">{user.name}</span>
          <span className="text-xs text-gray-500">{user.email}</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
