
import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import TicketDetails from "./pages/TicketDetails";
import TeamMembers from "./pages/TeamMembers";
import Reports from "./pages/Reports";

import { TicketProvider } from "./context/TicketContext";

function App() {
  return (
    <TicketProvider>
      <BrowserRouter>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/team" element={<TeamMembers />} />
            <Route path="/reports" element={<Reports />} />
            <Route
              path="/tickets/:id"
              element={<TicketDetails />}
            />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </TicketProvider>
  );
}

export default App;
