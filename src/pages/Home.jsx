import React from "react";
import { FaSearch, FaFilter, FaHotel, FaCar, FaShieldAlt, FaTicketAlt, FaShip } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Car rental",
    price: "₦80,000",
    unit: "Day",
    provider: "Car 45",
    icon: <FaCar className="text-blue-600" />,
    image: "https://images.unsplash.com/photo-1605559424843-0d6c2ad54214",
  },
  {
    id: 2,
    title: "Events",
    price: "₦80,000",
    unit: "Ticket",
    provider: "Cocobar",
    icon: <FaTicketAlt className="text-pink-600" />,
    image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335",
  },
  {
    id: 3,
    title: "Security",
    price: "₦80,000",
    unit: "Day",
    provider: "Santana Security",
    icon: <FaShieldAlt className="text-green-600" />,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  },
  {
    id: 4,
    title: "Apartments",
    price: "₦80,000",
    unit: "Night",
    provider: "Ibis Hotel",
    icon: <FaHotel className="text-purple-600" />,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
  },
  {
    id: 5,
    title: "Cruises",
    price: "₦80,000",
    unit: "Night",
    provider: "Ibis Hotel",
    icon: <FaShip className="text-indigo-600" />,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
];

const categories = ["All", "Car Rentals", "Apartments", "Cruises", "Events", "Security"];

const Home = () => {
  return (
    <div className="p-2 max-w-7xl mx-auto">

      {/* Search + Filter */}
      <div className="flex flex-col items-center sm:flex-row sm:items-center gap-4 mb-6">
        <div className="flex gap-2">
          <div className="flex items-center bg-gray-100 rounded-lg w-full px-3 py-2">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search for services"
              className="bg-transparent outline-none flex-1"
            />
          </div>
          <button className="bg-yellow-400 p-2 rounded-lg text-white w-full sm:w-auto">
            <svg width="14" height="12" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.333374 0.999997C0.333374 0.53976 0.70647 0.166664 1.16671 0.166664H12.8334C13.2936 0.166664 13.6667 0.53976 13.6667 0.999997C13.6667 1.46023 13.2936 1.83333 12.8334 1.83333H1.16671C0.70647 1.83333 0.333374 1.46023 0.333374 0.999997Z" fill="#033B76" />
              <path d="M2.00004 6C2.00004 5.53976 2.37314 5.16666 2.83337 5.16666H11.1667C11.6269 5.16666 12 5.53976 12 6C12 6.46023 11.6269 6.83333 11.1667 6.83333H2.83337C2.37314 6.83333 2.00004 6.46023 2.00004 6Z" fill="#033B76" />
              <path d="M4.50004 10.1667C4.0398 10.1667 3.66671 10.5398 3.66671 11C3.66671 11.4602 4.0398 11.8333 4.50004 11.8333H9.50004C9.96028 11.8333 10.3334 11.4602 10.3334 11C10.3334 10.5398 9.96028 10.1667 9.50004 10.1667H4.50004Z" fill="#033B76" />
            </svg>
          </button>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 px-1 py-2">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-lg whitespace-nowrap ${cat === "All" ? "bg-blue-900 text-white" : "bg-gray-100"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}

      {/* Services */}
      <h2 className="text-xl font-semibold mb-4">Top Services</h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white overflow-hidden"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-40 shadow-md rounded-md object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{service.title}</h3>
              <p className="text-black">
                <span className="font-medium">{service.price}</span>
                <span className="text-xs text-gray-800"> {service.unit}</span>
              </p>
              <div className="flex items-center text-sm text-gray-500 mt-1 gap-2">
                {service.icon}
                <span>{service.provider}</span>
              </div>
              <button className="mt-3 bg-yellow-500 text-white px-4 py-2 rounded-lg w-full">
                View more
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
