// import { useEffect, useState } from "react"
import './index.css'
import { useLoaderData } from "react-router-dom"

function GitData()
{
    // const [data,setData] = useState<unknown>(null)
    // useEffect(() => {
    //     fetch('https://api.github.com/users/ViralGujarati0')
    //     .then((res) => res.json())
    //     .then((res) => setData(res))
    // },[])

    const data = useLoaderData()

    return (
        <>
            <div className="text-center m-4 bg-gray-600 text-white text-3xl p-4">
                Github Followers: {(data as any)?.name}
                <img src={(data as any)?.avatar_url} alt="Git Profile Pic" width={300} />
            </div>
        </>
    )
}
export default GitData

export const githubInfoLoader = async () => {
    const res = await fetch('https://api.github.com/users/ViralGujarati0')
    return res.json()
}