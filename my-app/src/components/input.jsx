

import SearchIcon from '@mui/icons-material/Search';


export default function PostBar({placeholder, className}){


return(
    <div className='search-container'>

   



    <input type="text" placeholder={placeholder} className={` searchBar ${className}`} />

    
   </div>

)


}