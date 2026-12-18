import { FcGoogle } from "react-icons/fc";
import { FiGithub } from "react-icons/fi";
import Button from "./Button";

function SocialButtons({ text }) {
  return (
    <>
      <div className="flex items-center gap-sm text-xs uppercase text-muted">
        <span className="flex-1 border-t border-border" />
        {text}
        <span className="flex-1 border-t border-border" />
      </div>

      <div className="grid grid-cols-2 gap-sm">
        <Button variant="outline" icon={FcGoogle}>Google</Button>
        <Button variant="outline" icon={FiGithub}>GitHub</Button>
      </div>
    </>
  );
}

export default SocialButtons;
