import { UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./Auth";

export default function ProfileButton({ className }: { className?: string }) {
  const { user, openLogin } = useAuth();
  const navigate = useNavigate();

  return (
    <Link
      to="/profile"
      aria-label="Your profile"
      className={className}
      onClick={(event) => {
        if (user) return; // logged in: the link works as usual
        event.preventDefault(); // logged out: stay here and show the overlay
        openLogin(() => navigate("/profile"));
      }}
    >
      <UserRound size={21} strokeWidth={1.5} />
    </Link>
  );
}