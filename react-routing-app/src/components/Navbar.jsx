import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkStyle = { marginRight: "20px", textDecoration: "none" };

  return (
    <div style={{ padding: "15px", background: "#f2f2f2" }}>
      <NavLink to="/home" style={linkStyle}>Home</NavLink>
      <NavLink to="/aboutus" style={linkStyle}>About Us</NavLink>
      <NavLink to="/todos" style={linkStyle}>Todos</NavLink>
    </div>
  );
};

export default Navbar;
