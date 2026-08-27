import { Radio, Car, Users } from "lucide-react";

function RecentEvents() {
  return (
    <div className="panel">

      <div className="panel-header">
        <h2>Recent Events</h2>
        <span>Live</span>
      </div>

      <div className="event">

        <Radio size={20} />

        <div>
          <strong>Sensor Zone A</strong>
          <p>Environmental sensor reporting normally</p>
        </div>

        <time>12:41</time>

      </div>

      <div className="event">

        <Car size={20} />

        <div>
          <strong>Vehicle V-024</strong>
          <p>Movement detected in Zone B</p>
        </div>

        <time>12:39</time>

      </div>

      <div className="event">

        <Users size={20} />

        <div>
          <strong>Personnel P-108</strong>
          <p>Access activity recorded</p>
        </div>

        <time>12:37</time>

      </div>

    </div>
  );
}

export default RecentEvents;