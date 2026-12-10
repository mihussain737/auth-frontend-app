import React from "react";
import {
  Cable,
  Home,
  Info,
  LogIn,
  Person,
  Settings,
  UserPlus,
} from "lucide-react";
import {NavLink} from "react-router-dom"

const Navbar = () => {
  const token = localStorage.getItem("token");
  const publicNavItems = [
    {
      name: "Home",
      path: "/home",
      icon: Home,
    },
    {
      name: "About",
      path: "/about",
      icon: Info,
    },
    {
      name: "Services",
      path: "/services",
      icon: Settings,
    },
    {
      name: "Login",
      path: "/login",
      icon: LogIn,
    },
    {
      name: "Signup",
      path: "/signup",
      icon: UserPlus,
    },
  ];

  const privateNavItems = [
    {
      name: "students",
      path: "/students",
      icon: Cable,
    },
    {
      name: "teachers",
      path: "/teachers",
      icon: Person,
    },
  ];

  const navItems = token ? privateNavItems : publicNavItems;
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div>
            <div>
                <NavLink>
                    
                </NavLink>
            </div>
        </div>
    </nav>
  );
};

export default Navbar;
