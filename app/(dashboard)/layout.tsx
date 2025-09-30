"use client"

import { Navbar } from "@/components/navbar"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex overflow-y-auto flex-col items-center w-full h-full">
      <Navbar />
      <section className="flex justify-center w-full h-full mt-[117px] mb-[48px]">
        {children}
      </section>
    </main>
  );
}
