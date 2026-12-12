import { Routes, Route, Link } from "react-router-dom";
import { useContext } from "react";
import StudentList from "./StudentList.jsx";
import Favourites from "./Favourites.jsx";
import { StudentContext } from "./StudentContext.jsx";

export default function App() {
  const { favourites } = useContext(StudentContext);

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Student Portal</h2>
        <div className="links">
          <Link to="/">Student List</Link>
          <Link to="/favourites">Favourites</Link>
        </div>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/favourites" element={<Favourites />} />
        </Routes>
      </main>
    </div>
  );
}
