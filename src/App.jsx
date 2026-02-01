import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import Footer from "./Components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <>
      <Navbar />
      <main className="my-10 max-w-11/12 mx-auto">
        <Banner />
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
};

export default App;
