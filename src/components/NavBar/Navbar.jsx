import React from 'react';
import navImg from '../../assets/logo.png'
import coinImg from '../../assets/Currency.png'
const Navbar = ({ coin }) => {
    return (

        <div className="navbar bg-base-100  max-w-11/12 mx-auto">
            {/* profile section */}
            <div className="flex-1 gap-2">
                <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img className='w-16 h-16' alt="Tailwind CSS Navbar component" src={navImg} />
                        </div>
                    </div>
                    {/* <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li><a>Settings</a></li>
              <li><a>Logout</a></li>
            </ul> */}
                </div>
            </div>
            {/* coin section */}
            <div className="flex items-center gap-2">
                <p><span className='mr-2'>{coin}</span>coin's</p>
                <img className='w-5 h-5' src={coinImg} alt="" />
            </div>
        </div>

    );
};

export default Navbar;