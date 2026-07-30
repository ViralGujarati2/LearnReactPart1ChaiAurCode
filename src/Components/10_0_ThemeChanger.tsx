import { useEffect, useState } from 'react'
import { ThemeContextProvider } from './10_1_ThemeContext'
import './index.css'
import ThemeButton from './10_3_ThemeButton'
import Card from './10_2_Card'

function ThemeChanger()
{
    const[themeMode,setThemeMode] = useState<string>("light")

    const lightTheme = () => {
        setThemeMode("light")
    }

     const darkTheme = () => {
        setThemeMode("dark")
    }

    useEffect(() => {
        document.querySelector('html')?.classList.remove("light","dark")
        document.querySelector('html')?.classList.add(themeMode)
    },[themeMode])

    return (
        <ThemeContextProvider value={{themeMode,lightTheme,darkTheme}}>
            <div className="bg-[#210221] min-h-screen py-8">

            <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                
                <div className="mb-4">
                    <ThemeButton/>
                </div>

                <div className="flex flex-wrap gap-y-3">
                    <Card/>
                </div>
            </div>

        </div>
    </ThemeContextProvider>
    )
}
export default ThemeChanger