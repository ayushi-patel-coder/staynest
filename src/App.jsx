
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Homepage components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedPGs from "./components/FeaturedPGs";
import HowItWorks from "./components/HowItWorks";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";

// Authentication pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// Owner pages
import OwnerDashboard from "./pages/OwnerDashboard";
import AddListing from "./pages/AddListing";
import EditListing from "./pages/EditListing";

// Homepage
function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedPGs />
      <HowItWorks />
      <WhyChooseUs />
      <Footer />
    </>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Homepage */}
        <Route path="/" element={<HomePage />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Owner Dashboard */}
        <Route
          path="/owner/dashboard"
          element={<OwnerDashboard />}
        />

        {/* Add PG Listing */}
        <Route
          path="/owner/add-listing"
          element={<AddListing />}
        />

        {/* Edit PG Listing */}
        <Route
          path="/owner/edit-listing/:id"
          element={<EditListing />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
