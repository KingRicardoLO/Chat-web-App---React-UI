

import SearchIcon from '@mui/icons-material/Search';


export default function SearchBar({placeholder, className}){


return(
    <div className='search-container'>

   <SearchIcon className="search-icon" />



    <input type="text" placeholder={placeholder} className={` searchBar ${className}`} />

    
   </div>

)


}