import { useOutletContext, Link } from "react-router-dom";
import "./../Styles/Home.css";

const Home = () => {
  const { data } = useOutletContext();

  return (
    <div className="Home">
      <h1>Home Page</h1>
      <h2>Student Data Available</h2>

      <table className="product-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>CollegeName</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.email}</td>
              <td>{item.collegeName}</td>
              <td>{item.action}</td>

              <td>
                <Link to={`/student?id=${item.id}`}>
                  <button type="button">View</button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
