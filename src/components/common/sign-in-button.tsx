import Link from "next/link";
import { useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useAuthStore } from "@/store/auth-store";
import { signOut } from "@/actions/auth-action";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { UserRound } from "lucide-react";
import { Button } from "../ui/button";

export default function SignInButton() {
  const [dotLottie, setDotLottie] = useState<{
    play: () => void;
    stop: () => void;
  } | null>(null);

  const handleMouseEnter = () => {
    dotLottie?.play();
  };

  const handleMouseLeave = () => {
    dotLottie?.stop();
  };
  const profile = useAuthStore((state) => state.profile);
  return (
    <div>
      {profile.name ? (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button className="w-full" />}>
            <UserRound />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem>{profile.name}</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem variant="destructive" onClick={() => signOut()}>
                Logout
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Link
          href="/sign-in"
          className="flex justify-center items-center gap-2 flex-1 px-4 py-2 text-center bg-primary transition-colors hover:bg-primary/70 rounded-xl text-primary-foreground"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          Sign In
          <DotLottieReact
            src="/White.lottie"
            dotLottieRefCallback={(instance) => {
              setDotLottie(instance);
            }}
            className="size-4"
          />
        </Link>
      )}
    </div>
  );
}
