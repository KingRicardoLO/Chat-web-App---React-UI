
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import {Routes, Route, Outlet } from 'react-router-dom'



import './App.css'


import Navbar from './features/Navbar';

import Home from './pages/Home';

 function App() {
  return (
    

     <Routes>
                <Route path="/" element={<Navbar />}>

                   <Route path='/' element={<Home/>}/>

                  


                  
                </Route>

     </Routes>
      
     
      


    
  );
}
export default App
