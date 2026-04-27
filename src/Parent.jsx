import Child from  './Child'
import {useState} from 'react'
export default function Parent (){
const [name ,setName] =useState("")
const handled=(value)=>{
    setName (value)
}
return (
    <>=
    <h1>hey i am parent :{name}</h1>
   <div>
    <Child change={handled}/>
   </div>
   
    </>
)
}