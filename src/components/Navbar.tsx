import { Link } from "react-router-dom";
import MinervaLogo from "@/assets/minerva-logo.png";

const Navbar = () => (
  <nav className="bg-background border-b">
    <div className="container mx-auto flex items-center justify-between h-14 px-4">
      <Link to="/" className="flex items-center gap-2">
        <img src={MinervaLogo} alt="Minerva" className="h-8 w-auto" />
        <span className="font-bold text-lg">Minerva</span>
      </Link>
      <ul className="flex gap-6">
        <li><Link to="/features">Features</Link></li>
        <li><Link to="/process">Process</Link></li>
        <li><Link to="/insights">Insights</Link></li>
        <li><Link to="/reports">Reports</Link></li>
        <li><Link to="/standards">Standards</Link></li>
        <li><Link to="/compliance">Compliance</Link></li>
      </ul>
    </div>
  </nav>
);

export default Navbar;
