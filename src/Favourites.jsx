import { useContext } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "./StudentContext.jsx";

export default function Favourites() {
  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <div>
      <h1>Favourite Students</h1>

      {favourites.length === 0 ? (
        <div className="empty">
          <p>No favourite students added yet</p>
          <Link to="/">Go to Student List</Link>
        </div>
      ) : (
        <div className="grid">
          {favourites.map((student) => (
            <div className="card" key={student.id}>
              <h3>{student.name}</h3>
              <p>Roll No: {student.roll}</p>
              <button
                className="btn remove"
                onClick={() => removeFavourite(student.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}