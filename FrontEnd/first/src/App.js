import React from 'react'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Blog from './Blog'
import PageNotFound from './PageNotFound'
import {RouterProvider,createBrowserRouter} from 'react-router-dom'
 


const router = createBrowserRouter ([
    {
        path:"/",
        element: <Home></Home>
    },

    {
        path: "/about",
        element: <About></About>
    }  ,

     {
        path:"/blog",
        element: <Blog></Blog>
    },

    {
        path:"/contact",
        element: <Contact></Contact>
    },
    {
        path:"*",
        element:<PageNotFound></PageNotFound>
    }




])

export default function App(){

return(
    <>
        <RouterProvider router={router}></RouterProvider>

    </>

)


}










