import Link from "next/link";
import { useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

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
  return (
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
  );
}
