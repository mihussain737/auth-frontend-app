import React from "react";
import {
  Cable,
  Home,
  Info,
  LogIn,
  LogOut,
  MailX,
  Person,
  Settings,
  UserPlus,
  Football
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import {useDispatch} from 'react-redux'
import { logoutUser } from "../../services/actions/authActions";

const Navbar = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const dispatch=useDispatch();
  const publicNavItems = [
    // {
    //   name: "Home",
    //   path: "/home",
    //   icon: Home,
    // },
    // {
    //   name: "About",
    //   path: "/about",
    //   icon: Info,
    // },
    // {
    //   name: "Services",
    //   path: "/services",
    //   icon: Settings,
    // },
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
     {
      name: "Football",
      path: "/football",
      icon: Football,
    },
  ];

  const privateNavItems = [
    {
      name: "MyTracker",
      path: "/myTracker",
      icon: Cable,
    },
    {
      name: "AboutApp",
      path: "/aboutApp",
      icon: MailX,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: Person,
    },
     {
      name: "Football",
      path: "/football",
      icon: Football,
    },
   
  ];

  const navItems = token ? privateNavItems : publicNavItems;

  // const navItems=publicNavItems;

  const handleLogout = () => {
    try {
      const token=localStorage.getItem("token");
      const logoutResp=dispatch(logoutUser(token))
      localStorage.clear();
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* Navigations */}
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-2 rounded-lg text-md font-medium  transition ${isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"}`
                }
              >
                <div className=""><Icon className="text-blue-600 size-4"/><span>{item.name}</span></div>
              </NavLink>
            );
          })}
          {token ? (
            <button
              className="bg-red-600 rounded py-1.5 px-2 text-white hover:bg-red-700 cursor-pointer"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            ""
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
