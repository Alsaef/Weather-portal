import React, { useContext } from 'react';
import { IoMoonOutline, IoSunny } from "react-icons/io5";
import { ThemeAppContext } from '../context/ThemeContext';

const TheameNav = () => {
    const {theme, toggle}=useContext(ThemeAppContext)
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm mx-auto w-[70%] rounded-full px-4 shadow-blue-400 my-2">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl">Weather Portal</a>
                </div>
                <div className="flex-none">
                  <button onClick={toggle} className={`btn rounded-full ${theme==='light'?'btn-neutral':'btn-primary'}  hover:scale-110 transition duration-300`}>{theme==='light'?<IoMoonOutline />:<IoSunny/>}</button>
                </div>
            </div>
        </div>
    );
};

export default TheameNav;