import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import { BurnoutProvider } from "@/react-app/contexts/BurnoutContext";

export default function App() {
  return (
    <BurnoutProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </Router>
    </BurnoutProvider>
  );
}
