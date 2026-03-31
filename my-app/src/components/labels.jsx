import {Home, Person, Chat, Notifications} from '@mui/icons-material';

export default function Labels( {className,icon, Label, style} ) {
  return (
     
         <a href="#" className={` navlabels ${className}`} style={style}> <span className={`label-icon ${className}`}>{icon}</span> {Label}</a>
     
    );
}