import React from "react";

import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Singup from "./pages/Singup";
import Todo from "./components/Todo";
import Headers from "./components/Headers";
import Hero from "./pages/Hero";
const App = () => {
  return (
    <div>
      <Routes>
        <Route element={<Headers />}>
          <Route path="/" element={<Hero />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Singup />} />
          <Route path="/todo" element={<Todo />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
