import {useState} from 'react'
export default function Counter(){
    const [count,setCount]=useState(0);
    //
    function handleIncrement(){
        setCount(count=>count+1);
        
        console.log(count);
    }
    function handledecrement(){
        if(count===0){
            alert("cannot decrease")
            return;
        }
           setCount(count=>count-1);
       

        console.log(count);
    }
    return(
        <>
        <h1>Conter App</h1>
        <h3>Count={count}</h3>
        <button onClick={handleIncrement} > +</button>
        <button onClick={handledecrement} > -</button>
        </>
    )
}