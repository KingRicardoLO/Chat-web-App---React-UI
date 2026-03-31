import React from 'react';


import {Outlet} from 'react-router-dom'

import Logo from '../components/Logo';
import SearchBar from '../components/search';
import Labels from '../components/labels';
import { Home, SmartDisplay, Storefront, Groups, Notifications, Chat } from '@mui/icons-material';

import Profilepicture from '../components/Profilepicture';

export default function Navbar() {
    return (
       
     <header className='header'>
       <nav className='navbar'>
            
           <Logo />
           <SearchBar placeholder="Search for people,posts or groups" className="search-input" />
       
           <div className="nav-links">

              <Labels  icon={<Home  />} Label="Home" style={{color: ' #1155b3'}}  />
              <Labels  icon={<SmartDisplay />} Label="Watch" />
              <Labels  icon={<Storefront />} Label="Markets" />
              <Labels  icon={<Groups />} Label="Groups" />


           </div>
         
           
           <div className='nav-icons'>
            <Notifications  />
            <Chat  />


            </div>
            
           <Profilepicture src="https://randomuser.me/api/portraits/women/44.jpg" className="profile" />

        </nav>

          <Outlet />   

      </header>
    );
}