import { BrowserRouter, Route, Routes } from "react-router-dom";
import Background from "./components/Background";
import Login from "./pages/Login";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Mainlayout from "./Layouts/Mainlayout";
import Signup from "./pages/Signup";
import Forget from "./pages/Forget";
import Resetpass from "./pages/Resetpass";
import Createpass from "./pages/Createpass";
import Homebeforelogin from "./pages/Homebeforelogin";
import BooksPage from "./pages/BooksPage";
import SingelPage from "./pages/SingelPage";
export default function App() {
  return (
    <>
      <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Mainlayout />} />
        <Route index element={<Homebeforelogin/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/forget" element={<Forget/>}/>
        <Route path="/resetpass" element={<Resetpass/>}/>
        <Route path="/createpass" element={<Createpass/>}/>
        <Route path="/books" element={<BooksPage/>}/>
        <Route path="/singelpage/:id" element={<SingelPage/>}/>
      </Routes>
      <Footer />
    </BrowserRouter>
    </>
  )
}
