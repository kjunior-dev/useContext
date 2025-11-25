'use client'
import {useContext} from "react";
import {ThemeContext} from "@/src/context/ThemeContext";

export function HomeComponent(){
    const context = useContext(ThemeContext)

    if (!context) return

    const { theme, toggleTheme } = context

    const toggleThemeHome = () => {
        toggleTheme()
    }

    return(
        <div
            className={`${theme === 'light' ? 'text-black bg-white' : 'text-white bg-[#333]'} text-black flex flex-col items-center justify-center h-screen`}
        >
            <h1>HomeComponent</h1>
            <p>{JSON.stringify(theme)}</p>

            <button
                onClick={toggleThemeHome}
                className='bg-violet-950 p-2 text-white rounded-2xl w-[100px] ml-10 mt-10'
            >
                {
                    theme === 'light' ? 'Dark' : 'Light'
                }
            </button>
        </div>
    )
}