export default function Child({change}){
 return(
    <>
      <h1>i am child component</h1>
        <input
            placeholder="write your name"
            onChange = {(e)=> change(e.target.value)}
        />
    </>
 )
}