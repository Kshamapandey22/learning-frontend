import "./Header.css";
export default function Header({title}){//we can write anything in place of props like a ,b and so on

return (
    <>
    <header className="header">  
        <h1>{title}</h1>
        
        <nav className="bar"> 
         <a href="#" >Home</a>  
         <a href="#" >About us</a> 
         <a href="#" >Contact us</a> 
        </nav>
        
        </header>
    </>
    
);
}