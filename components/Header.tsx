import Image from "next/image";
import React from "react";
import Search from "./Search";
import FileUploader from "./FileUploader";
import { Button } from "./ui/button";

const Header = () => {
  return (
    <header className="hidden items-center justify-between gap-5 p-5 sm:flex lg:py-7 !xl:gap-10">
      <Search />
      <div className="flex items-center justify-center min-w-fit !gap-4">
        <FileUploader />
        <form>
          <Button
            type="submit"
            className="flex items-center justify-center h-[52px] min-w-[54px]  rounded-full  p-0 text-branch shadow-none transition-all hover:bg-branch"
          >
            <Image
              src="/assets/icons/logout.svg"
              alt="logo"
              width={24}
              height={24}
              className="w-6"
            />
          </Button>
        </form>
      </div>
    </header>
  );
};

export default Header;
