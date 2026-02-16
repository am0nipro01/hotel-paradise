import React from "react";
import Navbar from "./components/Navbar";
import { useLocation } from "react-router-dom";

const App = () => {
  // state, data
  const isOwnerPath = useLocation().pathname.includes("owner");
  // behaviour

  // render
  return (
    <>
      {!isOwnerPath && <Navbar />}

    </>
  )
}

export default App