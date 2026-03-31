

export default function Profilepicture( {src, className} ) {
    return (
        <img src={src} alt="Profile Picture" className={`profile-picture ${className}`} />
    );
}