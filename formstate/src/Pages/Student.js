import { useOutletContext, useNavigate } from "react-router-dom";
import "../Styles/Student.css";

import React from "react";
import ReactDOM from "react-dom/client";
import App from "../App";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    <Student />
  </React.StrictMode>
);


const Student = () => {
  const { data } = useOutletContext();  
  const navigate = useNavigate();

  return (
    <div className="student-page">
      <h1 className="student-title">Student List</h1>

      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>College Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.email}</td>
              <td>{student.collegeName}</td>
              <td>
                <button
                  className="view-btn"
                  onClick={() => navigate(`/student/${student.id}`)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Student;
