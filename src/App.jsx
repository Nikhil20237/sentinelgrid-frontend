import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Personnel from "./pages/Personnel";
import Vehicles from "./pages/Vehicles";
import Sensors from "./pages/Sensors";
import Events from "./pages/Events";
import Alerts from "./pages/Alerts";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <Sidebar />

        <main className="main">

          <Topbar />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/personnel" element={<Personnel />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/sensors" element={<Sensors />} />
            <Route path="/events" element={<Events />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>

        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;