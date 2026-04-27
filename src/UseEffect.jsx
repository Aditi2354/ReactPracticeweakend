import { useEffect,useState } from "react";

export default function Counter (){
    const[count,setCount] =useState(0)
    useEffect(()=>{
        const IntervalId= setInterval(()=>{
            setCount((p)=>p+1)
        },1000)
        return ()=>{
            clearInterval(IntervalId)
        }
    },[])
    return(
        <div>
            <h1>{count}</h1>
        </div>
    )
}