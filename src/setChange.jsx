import {useState} from 'react'

export default function Change(){
const[form,Setform] =useState({
    name:"",
    input:""
})
const onhandled=(prev)=>{
Setform({
    ...prev,
    name : form.input
})
}
return (
    <>
   <div >
   <h1>{form.name}</h1>
    <input 
      
        placeholder="write your Input"
        value ={form.input}
        onChange={(e)=> Setform({...form ,input :e.target.value})}
    />
    <span>
        <button onClick = {onhandled}>save</button>
    </span>
   </div>
  
    </>
)
}