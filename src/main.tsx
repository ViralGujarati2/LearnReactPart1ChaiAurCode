import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './Components/1_Component.tsx'
// import Counter from './Components/3_Counter.tsx'
// import PropsPassing from './Components/4_0_Props_Tailwind'
// import BGChanger from './Components/5_BGChanger'
// import PasswordGenerate from './Components/6_PasswordGenerate'
// import CurrencyTranslate from './Components/7_0_Currency'

// import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
// import ReactRouter from './Components/8_0_ReactRouter'
// import {AboutUs, ContactUs, GitData, Home, User, githubInfoLoader} from './Components/8_6_Exporter'

// import ContextApi from './Components/9_0_ContextApi'
// import ThemeChanger from './Components/10_0_ThemeChanger'




// // --> this is how react analyze the code actually
// const reactElement = React.createElement(
//   'a',
//   {href: 'https://google.com',target: '_blank'},
//   'Click me to visit Google'
// )

// const oneElement : HTMLElement = (
//     <a href="https://google.com" target='_blank'>Visit GOOGLE</a>
// )


// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <ReactRouter/>,
//     children: [
//       {
//         path: '',
//         element: <Home/>
//       },
//       {
//         path: 'about',
//         element: <AboutUs/>
//       },
//       {
//         path: 'contact',
//         element: <ContactUs/>
//       },
//     ]
//   }
// ])
// const router = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path='/' element={<ReactRouter/>}>
//       <Route path='' element={<Home/>} />
//       <Route path='about' element={<AboutUs/>} />
//       <Route path='contact' element={<ContactUs/>} /> 
//       <Route path='user/:userid' element={<User/>} /> 
//       <Route loader={githubInfoLoader} path='github' element={<GitData/>} /> 
//     </Route>
//   )
// )

const rootElement: HTMLElement | null = document.getElementById('root')

if(rootElement)
{
  createRoot(rootElement).render(  
    
    // reactElement

    // oneElement
    
    <StrictMode>

      <App />
      {/* <Counter/> */}
      {/* <PropsPassing/> */}
      {/* <BGChanger/> */}
      {/* <PasswordGenerate/> */}
      {/* <CurrencyTranslate/> */}
      {/* <RouterProvider router={router}/> */}
      {/* <ContextApi/> */}
      {/* <ThemeChanger/> */}

    </StrictMode>
  )
}
