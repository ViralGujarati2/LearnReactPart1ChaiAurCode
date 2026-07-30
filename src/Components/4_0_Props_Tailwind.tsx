import './index.css'
import DevUIIn from './4_1_Card'

function PropsPassing()
{
    let myData = {
        name: "Viral Rajput",
        age: 21
    }
    return (
        <>
            <h1 className='bg-green-400 text-black p-4 rounded-xl'>Tailwind Test</h1>
            <DevUIIn name="Viral Rajput" data={myData}/>
            <DevUIIn name="Rajputana" data={myData}/>
        </>
    )
}
export default PropsPassing


//pexels for get images

//  npm install -D tailwindcss postcss autoprefixer

// npx tailwindcss init -p

// // => tailwind.config.js

// content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}"
// ]

// // => index.css

// @tailwindcss base
// @tailwindcss components
// @tailwindcss utilities

//  npm install tailwindcss @tailwindcss/vite

// // => vite.config.ts

// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(),tailwindcss()],
// })

// // => index.css

// @import "tailwindcss";