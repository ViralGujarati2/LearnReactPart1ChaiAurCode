import { useState } from 'react'
import './bgchange.css'

function BGChanger()
{
    const [color,setColor] = useState<string>("pink")
    return (
        <>
            {/* <div className='w-full h-screen duration-200' style={{backgroundColor: color}}>
            <div className='fixed flex flex-wrap jusify-center botttom-12 inset-x-0 px-2'>
                <div className='fixed flex flex-wrap jusify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
                    <button onClick={() => setColor("orange")} className='outline-none px-4 px-1 rounded-full text-white shadow-lg' style={{backgroundColor:"orange"}}>Orange</button>
                    <button onClick={() => setColor("white")} className='outline-none px-4 px-1 rounded-full shadow-lg' style={{backgroundColor:"white"}}>White</button>
                    <button onClick={() => setColor("green")} className='outline-none px-4 px-1 rounded-full text-white shadow-lg' style={{backgroundColor:"green"}}>Green</button>
                </div>
            </div>
            </div> */}

            <div style={{backgroundColor:color}} id="container">
                <div id="footer">
                    <button id="ornage" onClick={() => setColor("orange")}>Orange</button>
                    <button id="white" onClick={() => setColor("white")}>White</button>
                    <button id="green" onClick={() => setColor("green")}>Green</button>
                </div>
            </div>
        </>
    )
}
export default BGChanger