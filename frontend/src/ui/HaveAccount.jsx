import { Link } from "react-router-dom";

function HaveAccount({ children, style, to }) {
  return (
    <Link to={to} className={style}>
      {children}
    </Link>
  );
}

export default HaveAccount;
