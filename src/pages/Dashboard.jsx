import { Users, Car, Radio, Bell } from "lucide-react";

import StatCard from "../components/StatCard";
import RecentEvents from "../components/RecentEvents";
import SystemHealth from "../components/SystemHealth";

function Dashboard() {
  return (
    <>
      <section className="stats">

        <StatCard
          icon={<Users size={24} />}
          title="Personnel"
          value="124"
        />

        <StatCard
          icon={<Car size={24} />}
          title="Vehicles"
          value="38"
        />

        <StatCard
          icon={<Radio size={24} />}
          title="Active Sensors"
          value="216"
        />

        <StatCard
          icon={<Bell size={24} />}
          title="Active Alerts"
          value="3"
        />

      </section>

      <section className="content-grid">

        <RecentEvents />

        <SystemHealth />

      </section>
    </>
  );
}

export default Dashboard;