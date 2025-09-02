import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from './Layouts/MainLayout.jsx';
import Home from './Components/Home.jsx';

import AddCoffee from './Components/AddCoffee.jsx';
import CoffeDetails from './Components/CoffeDetails.jsx';
import UpdateCoffee from './Components/UpdateCoffee.jsx';
import SignIn from './Components/Auth/SignIn.jsx';
import SignUp from './Components/Auth/SignUp.jsx';
import AuthProvider from './Provider/AuthProvider.jsx';
import Users from './Components/Users.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children:[
      {
      index : true,
      element:<Home></Home>,
      loader : ()=> fetch('http://localhost:3000/coffees'), 
      },
      {
        path: '/addcoffee',
        element:<AddCoffee></AddCoffee>
      },
      {
          path: '/coffee/:id',
        element:<CoffeDetails></CoffeDetails>
      },
      {
        path:'/updatecoffee/:id',

        element:<UpdateCoffee></UpdateCoffee>,
         loader:({params})=> fetch(`http://localhost:3000/coffees/${params.id}`)
           
         ,
      },
      {
        path:'/users',
        element:<Users></Users>,
        loader:()=> fetch('http://localhost:3000/users')
      },
      {
        path:'/signin',
        element: <SignIn></SignIn>
      },
      {
        path:'/signup',
        element: <SignUp></SignUp>
      }
    ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
          <RouterProvider router={router} />   
   </AuthProvider>
  </StrictMode>,
)
