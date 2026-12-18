import { Link } from "react-router-dom";

function AuthFooter({ text, to, linkText }) {
  return (
    <footer className="mt-lg text-center text-xs text-muted">
      {text && <span>{text} </span>}

      <Link
        to={to}
        className="font-semibold text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {linkText}
      </Link>
    </footer>
  );
}

export default AuthFooter;