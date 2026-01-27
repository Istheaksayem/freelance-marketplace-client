import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from './Layout/RootLayout.jsx';
import Home from './components/Home/Home.jsx';
import AllJobs from './components/AllJobs/AllJobs.jsx';
// import AddJobs from './components/AddJobs/AddJobs.jsx';
import AuthProvider from './Context/AuthProvider.jsx';
import Login from './components/Login/Login.jsx';
import Register from './components/Register/Register.jsx';
import { ToastContainer } from 'react-toastify';
import JobDetails from './components/JobDetails/JobDetails.jsx';
import PrivateRouter from './components/PrivateRoute/PrivateRoute.jsx';
import MyAcceptedTasks from './components/MyAcceptedTasks/MyAcceptedTasks.jsx';
import ErrorPage404 from './components/ErrorPage404/ErrorPage404.jsx';
import MyAddedJob from './components/MyAddedJob/MyAddedJob.jsx';
import UpdateJob from './components/UpdateJob/UpdateJob.jsx';
import DashboardLayout from './Layout/DashboardLayout.jsx';
import DashboardHome from './pages/dashboard/DashboardHome.jsx';
import Profile from './pages/dashboard/Profile/Profile.jsx';
import About from './pages/About/About.jsx';
import Contact from './pages/Contact/Contact.jsx';
import AddJob from './components/AddJobs/AddJobs.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "allJobs",
        Component: AllJobs
      },
      // {
      //   path: "addJob",
      //   element:<PrivateRouter><AddJobs></AddJobs></PrivateRouter>
      // },
      {
        path: "myTasks",
        element: <PrivateRouter><MyAcceptedTasks></MyAcceptedTasks></PrivateRouter>
      },
      {
        path: "login",
        Component: Login
      },
      {
        path: "register",
        Component: Register
      },
      {
        path: "/allJobs/:id",
        element: <PrivateRouter><JobDetails></JobDetails></PrivateRouter>
      },
      {
        path: "*",
        Component: ErrorPage404
      },
      {
        path: "myAddedJob",
        element: <PrivateRouter><MyAddedJob></MyAddedJob></PrivateRouter>
      },
      {
        path:"//update/:id",
        Component:UpdateJob
      },
      {
        path:"/about",
        Component:About
      },
      {
        path:"/contact",
        Component:Contact
      }
    ]
  },
  {
  path: 'dashboard',
  element: (
    <PrivateRouter>
      <DashboardLayout />
    </PrivateRouter>
  ),
  children: [
    {
      index: true,
      element:<DashboardHome></DashboardHome>
    },
    {
      path:"profile",
      element:<Profile></Profile>
    },
    {
      path:"addJob",
      element:<AddJob></AddJob>
    },
    {
      path: 'myTasks',
      element: <MyAcceptedTasks />
    },
    {
      path: 'myAddedJob',
      element: <MyAddedJob />
    },
    {
      path: 'update/:id',
      element: <UpdateJob />
    },
  
  ]
}

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />,
      <ToastContainer></ToastContainer>
    </AuthProvider>
  </StrictMode>,
)
