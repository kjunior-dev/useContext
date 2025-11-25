'use client'
import {useContext} from "react";
import {ThemeContext} from "@/src/context/ThemeContext";

export function ContactComponent(){
    const context = useContext(ThemeContext)

    if (!context) return

    const { theme } = context

    return(
        <div className={`${theme === 'light' ? 'text-black bg-white' : 'text-white bg-[#333]'} text-black flex flex-col items-center justify-center h-screen`}>
            ContactComponent
        </div>
    )
}