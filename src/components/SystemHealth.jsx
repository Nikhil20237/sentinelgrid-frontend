function SystemHealth() {
  return (
    <div className="panel">

      <div className="panel-header">
        <h2>System Health</h2>
      </div>

      <div className="health">
        <span>Backend API</span>
        <strong>Online</strong>
      </div>

      <div className="health">
        <span>Database</span>
        <strong>Online</strong>
      </div>

      <div className="health">
        <span>Event Processor</span>
        <strong>Online</strong>
      </div>

      <div className="health">
        <span>Sensor Network</span>
        <strong>Operational</strong>
      </div>

    </div>
  );
}

export default SystemHealth;