import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import GraduateDashboard from "./pages/GraduateDashboard";
import Profile from "./pages/Profile";
import PostJob from "./pages/PostJob";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/jobs"
          element={<Jobs />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
  path="/profile"
  element={<Profile />}
/>

        <Route
  path="/dashboard"
  element={<GraduateDashboard />}
/><Route
  path="/post-job"
  element={<PostJob />}
/>


      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;