import { useEffect,useState } from "react";

export default function ProductPage(){
    const[loading , setLoading]= useState(true)
    const[product,setProduct]=useState([])
    
    useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
    .then((res)=> res.json())
    .then( (data)=>{
     setProduct(data)  
     setLoading(false) 
    })
    .catch(()=>{
      setLoading(false)  
    })
    },[])
  if(loading) return <p>...loading</p>
  return(
    <>
        <div>
            <h1>products list</h1>
            <div>
                {
                 product.map((item)=>(
                 <div key={item.id}>
                  <h2>{item.title}</h2>
                  <p>{item.price}</p>
                 </div>
                 ))
                }
            </div>
        </div>
    </>
  )
}