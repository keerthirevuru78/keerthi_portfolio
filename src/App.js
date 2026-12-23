import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-blush">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}
