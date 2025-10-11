"use client";
import { useSession, signOut } from "next-auth/react";
import { User } from "next-auth";
import React from "react";
import Link from "next/link";
import { Button } from "./ui/button";

const Navbar = () => {
  const { data: session } = useSession();
  const user = session?.user as User;

  return (
    <nav className="py-4 px-2 md:p-6 shadow-md">
      <div className=" mx-auto flex justify-between items-center container">
        <Link className="sm:text-2xl text-xl font-bold   md:mb-0 " href="/">
          Mystry Message
        </Link>
        {session ? (
          <div>
            <span className="mr-4 font-semibold sm:text-lg text-[12px] max-sm:fixed max-sm:top-[45px] max-sm:left-4">
              Welcome {user?.username || user?.email}
            </span>

            <Button className=" m-auto text-[12px]" onClick={() => signOut()}>
              Logout
            </Button>
            <Link href={"/dashboard"}>
              <Button className="w-fit m-auto ml-2 text-[12px]">
                Dashboard
              </Button>
            </Link>
          </div>
        ) : (
          <Link href={"/sign-in"}>
            <Button className="w-full m-auto ">Login</Button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
