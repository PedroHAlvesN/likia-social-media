"use client"

import { usePathname } from "next/navigation";

export default function AuthLayout({children,}: Readonly<{children: React.ReactNode;}>) {
    const urlPathName = usePathname()
  return (
    <main  className="w-full h-full bg-[url(/background-auth.png)] flex">
        <div className="max-w-7xl w-full mx-auto flex justify-between items-center">
            { urlPathName != "/auth/forgot-password" &&
                <div className="flex flex-col items-center">
                    <h1 className="flex gap-[16px] text-6xl mb-[64px]">
                        <img src="/logo.png" alt="Logo" className="w-[60px] h-[60px]" />
                        Portfolio Builder
                    </h1>
                    <h2 className="text-center text-4xl mb-[16px] pb-[8px]">
                        Create your own portfolio <b className="text-[--text-blue]">full customized!</b>
                    </h2>
                    <p className="w-[550px] text-center text-2xl text-[--text-gray] font-light">
                        Drag and drop customized cards into your portfolio and export it in different extensions.
                    </p>
                </div>
            }
            {children}
        </div>
    </main>
  );
}
