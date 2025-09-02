import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Learn from "./components/Learn";
import NotFound from "./components/NotFound";
import Contact from "./components/Contact";
import About from "./components/About";
import Login from "./components/Login";
import Register from "./components/Register";
import Services, { AddUser, DeleteUser, SeeAllUser, UpdateUser } from "./components/Services";

const router=createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                path:"about",
                element:<About/>
            },
            {
                path:"contact",
                element:<Contact/>
            },
            {
                path:"login",
                element:<Login/>
            },
            {
                path:"register",
                element:<Register/>
            },
            {
                path:"services",
                element:<Services/>,
                children:[
                    {
                        path:"add",
                        element:<AddUser/>
                    },
                    {
                        path:"update",
                        element:<UpdateUser/>
                    },
                    {
                        path:"delete",
                        element:<DeleteUser/>
                    },
                    {
                        path:"seeall",
                        element:<SeeAllUser/>
                    },
                ]
            },
            
        ]
    },
    {
        path:"/learn",
        element:<Learn/>
    },
    {
        path:"*",
        element:<NotFound/>
    },
]);
export default router;