import { Link } from "react-router-dom";

function AuthFooter({ text, to, linkText }) {
  return (
    <p className="text-center text-xs text-muted">
      {text}{" "}
      <Link to={to} className="font-semibold text-foreground">
        {linkText}
      </Link>
    </p>
  );
}

export default AuthFooter;
