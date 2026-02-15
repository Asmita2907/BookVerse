import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./BookVerse/Navbar";
import AboutUs from "./BookVerse/AboutUs";
import Home from "./BookVerse/Home";
import BookList from "./BookVerse/BookList";
//import GetBook from "./BookVerse/GetBook";



import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/booklist" element={<BookList/>}/>
      
      </Routes>
    </BrowserRouter>
  );
}

export default App;
