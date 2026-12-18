import { FcGoogle } from "react-icons/fc";
import { FiGithub } from "react-icons/fi";

import Button from "./Button";

function SocialButtons({ text = "Or continue with" }) {
  return (
    <div className="mt-lg flex flex-col gap-md">
      <div className="flex items-center gap-sm text-xs uppercase text-muted">
        <span className="flex-1 border-t border-border" />

        <span>{text}</span>

        <span className="flex-1 border-t border-border" />
      </div>

      <div className="grid grid-cols-1 gap-sm sm:grid-cols-2">
        <Button
          type="button"
          variant="outline"
          icon={FcGoogle}
          aria-label="Continue with Google"
        >
          Google
        </Button>

        <Button
          type="button"
          variant="outline"
          icon={FiGithub}
          aria-label="Continue with GitHub"
        >
          GitHub
        </Button>
      </div>
    </div>
  );
}

export default SocialButtons;