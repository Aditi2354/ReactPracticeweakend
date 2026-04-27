export  default function Props({user}){
    const{name,age}=user
 return (
    <>
        <p>{name}</p>
        <div>{age}</div>
    </>
 )
}