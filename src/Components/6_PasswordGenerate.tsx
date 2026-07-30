import { useCallback, useEffect, useRef, useState } from 'react'
import './index.css'

function PasswordGenerate()
{
    const [passlenght,setPassLength] = useState<number>(8)
    const [numberAllowed,setNumberAllowed] = useState<boolean>(false)
    const [characterAllowed,setCharacterAllowed] = useState<boolean>(false)
    const [password,setPassword] = useState<string>()

    const passwordGenerator = useCallback(() => {

        let pass:string = ""
        let str:string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

        if(numberAllowed)
            str += "0123456789"

        if(characterAllowed)
            str += "!@#$%^&*()[]{}\|;:,./"

        for (let i = 1; i <= passlenght; i++) {
            let char = Math.floor(Math.random() * str.length + 1)
            pass += str.charAt(char)
        }
        setPassword(pass)

    },[passlenght,numberAllowed,characterAllowed])

    useEffect(() => {
        passwordGenerator()
    },[passlenght,numberAllowed,characterAllowed,passwordGenerator])

    const passwordRef = useRef<HTMLInputElement>(null)

    const copyPasswordToClipboard = useCallback(() => {
        // passwordRef.current?.select();
        // passwordRef.current?.setSelectionRange(3,5);
        window.navigator.clipboard.writeText(password ?? "")
    },[password])

    return (
        <>
            <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-500'>
                <h1 className='text-white text-center my-3'> Password Generate </h1>
                <div className='flex shadow rounded-lg overflow-hidden mb-4'>
                    <input 
                        type="text" 
                        value={password}
                        className='outline-none w-full py-1 px-3 bg-green-200'
                        placeholder='password'
                        readOnly
                        ref={passwordRef}
                    />
                    <button className='outline-none bg-blue-400 text-white px-3 py-0.5 shrink-0' onClick={copyPasswordToClipboard}> copy </button>
                </div>
                <div className='flex text-sm gap-x-2'>
                    <div className='flex items-center gap-x-1'>
                        <input 
                        type="range"
                        min={6}
                        max={100}
                        value={passlenght}
                        className='cursor-pointer'
                        onChange={(e) => {setPassLength(Number(e.target.value))}}
                        />
                        <label className='text-yellow-200'>Length: {passlenght}</label>
                    </div>
                    <div className="flex items-center gap-x-1">
                        <input
                            type="checkbox"
                            defaultChecked={numberAllowed}
                            id="numberInput"
                            onChange={() => {
                                setNumberAllowed((prev) => !prev);
                            }}
                        />
                        <label htmlFor="numberInput" className='text-yellow-200'>Numbers</label>
                    </div>
                    <div className="flex items-center gap-x-1">
                        <input
                            type="checkbox"
                            defaultChecked={characterAllowed}
                            id="characterInput"
                            onChange={() => {
                                setCharacterAllowed((prev) => !prev )
                            }}
                        />
                        <label htmlFor="characterInput" className='text-yellow-200'>Characters</label>
                    </div>
                </div>
            </div>
        </>
    )
}
export default PasswordGenerate