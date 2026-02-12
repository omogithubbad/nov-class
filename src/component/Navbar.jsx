import React from "react";

const Navbar = () => {
    return (
        <nav className="bg-red-400 flex justify-between items-center  py-5 px-10">
            <div><img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/site-logo-white.svg" alt="logo" /></div>
           <div >
            <ul className="flex gap-10 text-white">
                <li>Home</li>
                <li>About</li>
                <li>Our work</li>
                <li>Stories</li>
                <li>Contact</li>    
            </ul>
           </div>
           <div>
            <button className="bg-white rounded-2xl text-2xl text-black py-3 px-10 hover:bg-green-500 cursor-pointer animate-pulse">Donate</button>
            </div> 
        </nav>
    );
}

export default Navbar;

