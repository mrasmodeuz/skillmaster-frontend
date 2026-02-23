// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { SkillProvider } from "./context/SkillContext";
import { BookingProvider } from "./context/BookingContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import GymBackground from "./components/GymBackground";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SkillDetails from "./pages/SkillDetails";
import Bookings from "./pages/Bookings";
import Profile from "./pages/Profile";
import CreateSkill from "./pages/CreateSkill";
import BecomeMentor from "./pages/BecomeMentor";
import MentorProfile from "./pages/MentorProfile";
import SessionBooking from "./pages/SessionBooking";
import PaymentSuccess from "./pages/PaymentSuccess";
import Reviews from "./pages/Reviews";
import EditSkill from "./pages/EditSkill";
import Workouts from "./pages/Workouts";
import Impact from "./pages/Impact";


function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <AuthProvider>
        <SkillProvider>
          <BookingProvider>
            <div className="App">
              <GymBackground />
              <Header />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/skill/:id" element={<SkillDetails />} />
                  <Route path="/bookings" element={<Bookings />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/create-skill" element={<CreateSkill />} />
                  <Route path="/become-mentor" element={<BecomeMentor />} />
                  <Route path="/mentor/:id" element={<MentorProfile />} />
                  <Route path="/book-session/:skillId" element={<SessionBooking />} />
                  <Route path="/payment-success" element={<PaymentSuccess />} />
                  <Route path="/reviews" element={<Reviews />} />
                  <Route path="/edit-skill/:id" element={<EditSkill />} />
                  <Route path="/workouts" element={<Workouts />} />
                  <Route path="/impact" element={<Impact />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </BookingProvider>
        </SkillProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;