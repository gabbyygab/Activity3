import { useState } from "react";
import BookingNestAuth from "./pages/Auth";
import { ToastContainer } from "react-toastify";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BookingNestAuth />
      <ToastContainer />
    </>
  );
}

export default App;
