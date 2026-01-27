import React, { use, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../Context/AuthContext';
import { toast } from 'react-toastify';
import userImg from '../../assets/user.png'

const NavBar = () => {

    const { user, logout } = use(AuthContext)
    const [theme, setTheme] = useState('light')

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme');
        const html = document.querySelector("html")

        if (storedTheme) {
            setTheme(storedTheme);
            html.setAttribute("data-theme", storedTheme)
        }
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);


    }, [theme]);


    const handleTheme = (checked) => {
        // const html =document.querySelector("html")
        if (checked) {
            setTheme("dark")
        }
        else {
            setTheme("light")
        }
    }

    const handleLogout = () => {
        logout()
            .then(() => {
                toast("logout successfully")
            })
            .catch(error => {
                console.log(error)
            })

    }

    const links = <>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/allJobs">AllJobs</NavLink></li>

        {user && (
            <>
                {/* <li><NavLink to="/addJob">Add Jobs</NavLink></li> */}
                {/* <li><NavLink to="/addJob">Add Jobs</NavLink></li>
                <li><NavLink to="/myTasks">My Accepted Tasks</NavLink></li>
                <li><NavLink to="/myAddedJob">My Added Job</NavLink></li> */}

                <li><NavLink to="/dashboard">Dashboard</NavLink></li>
                <li><NavLink to="/about">About</NavLink></li>
                <li><NavLink to="/contact">Contact</NavLink></li>
            </>
        )}
    </>
    return (
        <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-2 lg:px-8">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <a className="btn btn-ghost text-xl font-bold">Freelance <span className="text-green-500">MarketPlace</span></a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end gap-2">

                {/*  Desktop View */}
                <div className="hidden lg:flex items-center gap-2">

                    <input
                        onChange={(e) => handleTheme(e.target.checked)}
                        type="checkbox"
                        checked={theme === 'dark'}
                        className="toggle"
                    />

                    <div className='tooltip tooltip-bottom' data-tip={user?.displayName || "user"}>
                        <img
                            className='w-12 h-12 rounded-full cursor-pointer'
                            src={user?.photoURL ? user.photoURL : userImg}
                            alt="User Avatar"
                        />
                    </div>

                    {user ? (
                        <button onClick={handleLogout} className="btn btn-primary">
                            Sign Out
                        </button>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-outline btn-primary">
                                Login
                            </Link>
                            <Link to="/register" className="btn btn-primary">
                                Register
                            </Link>
                        </>
                    )}
                </div>

                {/*Mobile View */}
                <div className="dropdown dropdown-end lg:hidden">
                    <div tabIndex={0} role="button">
                        <img
                            className="w-10 h-10 rounded-full"
                            src={user?.photoURL ? user.photoURL : userImg}
                            alt="User"
                        />
                    </div>

                    <ul
                        tabIndex={0}
                        className="menu dropdown-content mt-3 p-3 shadow bg-base-100 rounded-box w-52 space-y-2"
                    >

                        {/* Theme Toggle */}
                        <li className="flex justify-between items-center">
                            <span>Dark Mode</span>
                            <input
                                onChange={(e) => handleTheme(e.target.checked)}
                                type="checkbox"
                                checked={theme === 'dark'}
                                className="toggle"
                            />
                        </li>

                        <hr />

                        {user ? (
                            <li>
                                <button onClick={handleLogout} className="btn btn-sm btn-primary w-full">
                                    Sign Out
                                </button>
                            </li>
                        ) : (
                            <>
                                <li>
                                    <Link to="/login" className="btn btn-sm btn-outline btn-primary w-full">
                                        Login
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/register" className="btn btn-sm btn-primary w-full">
                                        Register
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>

            </div>


        </div>
    );
};

export default NavBar;