"use client";
import Link from "next/link";
import { Button } from "../ui/button";
import { UserRound } from "lucide-react";

import { useAuthStore } from "@/store/auth-store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { signOut } from "@/actions/auth-action";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import SignInButton from "./sign-in-button";

export const NAVBAR_CONSTANT = [
  { title: "About", value: "/" },
  { title: "Reserve Table", value: "tables" },
  { title: "Products", value: "products" },
  { title: "Partner With Us", value: "join-us" },
  { title: "Docs", value: "docs" },
];

export default function Navbar() {
  const profile = useAuthStore((state) => state.profile);

  const pathname = usePathname();
  return (
    <div className="lg:flex w-full overflow-hidden lg:rounded-t-lg hidden">
      <div className="flex flex-1 my-auto">
        {NAVBAR_CONSTANT.map((nav) => {
          return (
            <Link
              href={nav.value}
              key={nav.value}
              className={cn(
                "flex-1 px-4 py-2 text-center transition-colors hover:bg-muted/70 ",
                nav.value == pathname ? "bg-primary" : "bg-muted",
              )}
            >
              {nav.title}
            </Link>
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        {profile.name ? (
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              <UserRound />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuItem>{profile.name}</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => signOut()}
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <SignInButton />
        )}
      </div>
    </div>
  );
}
