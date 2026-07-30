import { Outlet } from 'react-router-dom'
import {Header,Footer} from './8_6_Exporter'

function ReactRouter()
{
    return (
        <>
            <Header/>
            <Outlet/>
            <Footer/>
        </>
    )
}
export default ReactRouter