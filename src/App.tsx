import { ToastContainer } from "react-toastify";
import "./index.css";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
      <AppRoutes />

      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover={true}
        draggable={false}
        theme="light" // or "dark"
      />
    </>
  );
}

export default App;
