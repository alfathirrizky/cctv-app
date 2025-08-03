import { Home, FileText, Settings, LogOut, Cctv, Book, Phone } from "lucide-react";
import { NavLink } from "react-router-dom";
import injourneyLogo from "../assets/injourney-logo.png";
import profilePic from "../assets/tony.jpg";

export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-white text-black flex flex-col p-4 shadow-lg justify-between">
      {/* Logo dan Navigasi */}
      <div>
        <img
          src={injourneyLogo}
          alt="InJourney Logo"
          className="mb-10 w-44 mx-auto"
        />
        <nav className="flex flex-col gap-2">
          <SidebarItem to="/" icon={<Home size={20} />} label="Dashboard" />
          <SidebarItem to="/cctv" icon={<Cctv size={20} />} label="CCTV Monitoring" />
          <SidebarItem to="/report" icon={<FileText size={20} />} label="Laporan Kejadian" />
          <SidebarItem to="/contact" icon={<Phone size={20} />} label="Kontak Darurat" />
        </nav>
      </div>

      {/* Profil dan Logout */}
      <div className="flex items-center gap-4 mb-5">
        <img
          src={profilePic}
          alt="profile"
          className="w-12 h-12 rounded-full"
        />
        <div>
          <h1 className="font-semibold">Tony Stark</h1>
          <p className="text-gray-500">CEO</p>
        </div>
        {/* Tombol Logout - tidak pakai routing */}
        <SidebarItem to={'/login'} icon={<LogOut size={20} color="red" />} danger onClick={() => alert("Logging out...")} />
      </div>
    </div>
  );
}

// Komponen SidebarItem
function SidebarItem({ icon, label, to, danger, onClick }) {
  const baseClass = `
    flex items-center gap-3 px-3 py-2 rounded-2xl cursor-pointer transition-all font-semibold
  `;

  // Jika ada 'to' maka render NavLink (routing), jika tidak render <div> biasa
  if (to) {
    return (
      <NavLink
        to={to}
        className={({ isActive }) =>
          baseClass +
          (danger
            ? " text-red-600 hover:bg-red-100"
            : isActive
            ? " bg-blue text-white"
            : " text-blue hover:bg-blue/30")
        }
      >
        {icon}
        {label && <span>{label}</span>}
      </NavLink>
    );
  }

  return (
    <div
      className={`${baseClass} ${danger ? "text-red-600 hover:bg-red-100" : "text-blue-700 hover:bg-blue-100"}`}
      onClick={onClick}
    >
      {icon}
      {label && <span>{label}</span>}
    </div>
  );
}
