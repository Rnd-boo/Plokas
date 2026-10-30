"use client";

import GuestInput from "@/components/common/guest-input";
import FloatingInput from "@/components/common/floating-input";
import Navbar, { NAVBAR_CONSTANT } from "@/components/common/navbar";
import SignInButton from "@/components/common/sign-in-button";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Separator } from "@/components/ui/separator";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="lg:flex lg:h-dvh w-full gap-1 lg:overflow-hidden p-1 bg-background h-full">
      <aside className="flex-1 h-full lg:w-1/2 flex-col lg:justify-between bg-secondary rounded-lg p-4 lg:order-2">
        <div className="flex justify-between md:justify-end">
          <h1 className="text-2xl">Plokas</h1>
          <div className="md:hidden">
            <Button size="icon" onClick={() => setIsMenuOpen((prev) => !prev)}>
              {isMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </Button>
            <Drawer
              swipeDirection="right"
              open={isMenuOpen}
              onOpenChange={setIsMenuOpen}
            >
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle className="flex justify-between text-2xl">
                    Plokas.
                    <Button
                      size="icon"
                      onClick={() => setIsMenuOpen(false)}
                      className="-mt-1"
                    >
                      <X className="size-5 " />
                    </Button>
                  </DrawerTitle>
                </DrawerHeader>
                <div className="flex flex-col gap-4 mt-4 p-4 pb-0">
                  {NAVBAR_CONSTANT.map((nav, index) => {
                    if (index === 0) return;
                    return (
                      <Link href={nav.value} key={nav.value}>
                        {nav.title}
                      </Link>
                    );
                  })}
                  <Separator />
                </div>
                <DrawerFooter className="w-full">
                  <SignInButton />
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
        <DotLottieReact
          src="/pos1.lottie"
          loop
          autoplay
          layout={{ fit: "contain" }}
          className="w-md absolute right-0 mask-x-to-150%"
        />
        <div className="my-44"></div>
        <h2 className="font-semibold text-xl z-20 relative">
          Find Your Table.
          <br /> Enjoy Your Moment.
        </h2>
        <p className=" z-20 relative text-sm">
          Discover great restaurants, check real-time table availability, and
          book your next sitting experience effortlessly.
        </p>

        <div className="my-8 bg-muted-foreground/50 p-2 rounded-xl">
          <p className="text-xs px-1 text-background">
            Where would you like to sit?
          </p>
          <div className="grid grid-cols-[2fr_1fr] gap-2 my-2">
            <FloatingInput label="Places name or location" />
            <GuestInput />
          </div>
          <Button className="w-full">
            Find <Search />{" "}
          </Button>
        </div>
        <div className="justify-end text-sm md:flex hidden">
          <p>footer</p>
          <h1>Plokas.</h1>
        </div>
      </aside>
      <main className="flex h-full min-w-0 flex-1 flex-col bg-primary overflow-hidden rounded-lg text-foreground mt-1 lg:mt-0">
        <Navbar />

        <div className="min-h-0 flex-1 overflow-y-auto md:scroll-area p-4">
          <div className="h-20 w-full">Conteent</div>
          <div className="h-20 w-full">Conteent</div>
          <div className="h-20 w-full">Conteent</div>
          <div className="h-20 w-full">Conteent</div>
          <div className="h-20 w-full">Conteent</div>
          <div className="h-20 w-full">Conteent</div>
          <p className="text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae sint
            assumenda eos officia consequuntur, natus possimus laudantium //
            delectus cum ratione magnam odio explicabo architecto unde et
            accusamus in tempore
          </p>
          <div className="h-20 w-full">Conteent</div>
          <p className="text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae sint
            assumenda eos officia consequuntur, natus possimus laudantium //
            delectus cum ratione magnam odio explicabo architecto unde et
            accusamus in tempore
          </p>{" "}
          <div className="h-20 w-full">Conteent</div>
          <p className="text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae sint
            assumenda eos officia consequuntur, natus possimus laudantium //
            delectus cum ratione magnam odio explicabo architecto unde et
            accusamus in tempore
          </p>
        </div>
      </main>
    </div>
  );
}
