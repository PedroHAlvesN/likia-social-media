"use client"

import { LayoutDashboard } from "lucide-react"
import { Columns3Cog } from "lucide-react"
import { AuthButton } from "@/components/auth-button"
import Link from "next/link"
import { useEffect, useState } from "react"

export const Navbar = () => {
    const [ currentURL, setCurrentURL ] = useState(window.location.href)

    useEffect(() => {
        setCurrentURL(window.location.href)
    }, [window.location.href])

    return (
        <nav className="flex fixed w-full gap-[16px] border-b border-gray-800 p-[16px]">
            <div className="flex w-full max-w-5xl mx-auto">
                <h1 className="flex items-center gap-[8px] select-none text-lg">
                    <img src="/logo.png" className="w-[24px] h-[24px]" />
                    Portfolio Builder
                </h1>
                <div className="flex gap-[48px] h-full self-center items-center mx-auto">
                    <Link href="/" className={`flex items-center h-full gap-[8px] relative hover:after:bg-gray-600 after:absolute after:w-full after:h-[3px] after:rounded-md after:bottom-[-2px]`}>
                        <LayoutDashboard color="white" size={16} />
                        Seus projetos
                    </Link>
                    <a href="/templates" className="flex items-center justify-between h-full gap-[8px] relative hover:after:bg-gray-600 after:absolute after:w-full after:h-[3px] after:rounded-md after:bottom-[-2px]">
                        <Columns3Cog color="white" size={16} />
                        Templates
                    </a>
                </div>
                <AuthButton />
            </div>
        </nav>
    )
}