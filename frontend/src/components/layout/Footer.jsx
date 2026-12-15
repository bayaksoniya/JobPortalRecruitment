import Container from "./Container";
import { Link } from "react-router-dom";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-slate-50 py-6">
      <Container
        className="flex flex-col items-center gap-2 text-center text-sm
text-slate-600 sm:flex-row sm:justify-between sm:text-left"
      >
        <p>CareerConnect, a Job Portal and Recruitment Management System</p>
        <div className="flex items-center gap-3">
          <Link to="/terms" className="hover:text-blue-700">Terms and Conditions</Link>
          <p>&copy; {year} All rights reserved</p>
        </div>
      </Container>
    </footer>
  );
}
