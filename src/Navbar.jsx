import React from 'react';
import './Navbar.css';

function Navigation(){
    return(
        <div className='nav'>
            <div className='center'>
                <h3>DEV@Deakin 2025</h3>
            </div>
            <div className="center">
                <input type="text" id="search-bar" placeholder='Search...'></input>
            </div>
            <div className='cen'>
            </div>
            <div className='cen'>
                <h3>Login</h3>
            </div>
        </div>
    )
}

export default Navigation;