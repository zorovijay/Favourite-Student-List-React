import { useContext } from "react";
import { StudentContext } from "./StudentContext.jsx";

const students = [
  { id: 101, name: "Aarav Sharma", roll: "CS101" },
  { id: 102, name: "Diya Patel", roll: "CS102" },
  { id: 103, name: "Rohan Mehta", roll: "CS103" },
  { id: 104, name: "Sneha Reddy", roll: "CS104" },
  { id: 105, name: "Karthik Iyer", roll: "CS105" },
  { id: 106, name: "Ananya Singh", roll: "CS106" },
];

export default function StudentList() {
  const { addFavourite, removeFavourite, isFavourite } =
    useContext(StudentContext);

  return (
    <div>
      <h1>All Students</h1>
      <div className="grid">
        {students.map((student) => (
          <div className="card" key={student.id}>
            <h3>{student.name}</h3>
            <p>Roll No: {student.roll}</p>

            {isFavourite(student.id) ? (
              <button
                className="btn remove"
                onClick={() => removeFavourite(student.id)}
              >
                Remove from Favourite
              </button>
            ) : (
              <button
                className="btn add"
                onClick={() => addFavourite(student)}
              >
                Add to Favourite
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}