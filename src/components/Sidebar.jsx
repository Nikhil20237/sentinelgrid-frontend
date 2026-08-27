import {
  LayoutDashboard,
  Users,
  Car,
  Radio,
  Activity,
  Bell,
  BarChart3,
  Settings,
  ShieldCheck,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
        <ShieldCheck size={28} />
        <span>SentinelGrid</span>
      </div>

      <nav>

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>


        <NavLink
          to="/personnel"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <Users size={20} />
          <span>Personnel</span>
        </NavLink>


        <NavLink
          to="/vehicles"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <Car size={20} />
          <span>Vehicles</span>
        </NavLink>


        <NavLink
          to="/sensors"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <Radio size={20} />
          <span>Sensors</span>
        </NavLink>


        <NavLink
          to="/events"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <Activity size={20} />
          <span>Events</span>
        </NavLink>


        <NavLink
          to="/alerts"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <Bell size={20} />
          <span>Alerts</span>
        </NavLink>


        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <BarChart3 size={20} />
          <span>Analytics</span>
        </NavLink>

      </nav>


      <NavLink
        to="/settings"
        className={({ isActive }) =>
          isActive
            ? "nav-item settings active"
            : "nav-item settings"
        }
      >
        <Settings size={20} />
        <span>Settings</span>
      </NavLink>

    </aside>
  );
}

export default Sidebar;