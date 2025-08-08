import Image from "next/image";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen">
      <section className="justify-center bg-branch p-10 hidden items-center w-1/2 lg:flex xl:w-2/5">
        <div className="flex max-h-[800px] max-w-[430px] flex-col space-y-12 justify-center">
          <Image
            src="/assets/icons/logo-full.svg"
            alt="logo"
            width={224}
            height={82}
            className="h-auto"
          />

          <div className="space-y-5 text-white">
            <h1 className="text-3xl font-bold">
              Manage your files the best way
            </h1>
            <p className="text-base">
              This is a place where you can store of your documents.
            </p>
          </div>

          <Image
            src="/assets/images/files.png"
            alt="files"
            width={342}
            height={342}
            className="transition-all hover:rotate-2 hover:scale-105"
          />
        </div>
      </section>

      <section className="flex flex-1 items-center flex-col bg-white p-4 py-10 lg:justify-center lg:p-10 lg:py-0">
        <div className="mb-16 lg:hidden">
            <Image 
                src="/assets/icons/logo-full-brand.svg"
                alt="logo"
                width={224}
                height={82}
                className="h-auto w-[200px] lg:w-[250px]"
            />
        </div>
      {children}
      </section>
    </div>
  );
};

export default Layout;
