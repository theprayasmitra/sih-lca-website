import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-background border-b">
      <div className="container mx-auto flex items-center justify-between h-14 px-4">
        {/* Logo */}
        <Link to="/" className="font-bold text-lg">
          MyApp
        </Link>

        {/* Menu */}
        <ul className="flex gap-6">
          <li><Link to="/features">Features</Link></li>
          <li><Link to="/process">Process</Link></li>
          <li><Link to="/insights">Insights</Link></li>
          <li><Link to="/reports">Reports</Link></li>
          <li><Link to="/standards">Standards</Link></li> {/* 👈 add here */}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
