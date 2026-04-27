export default function Navbar(){
    return(
        <>
        <nav className="bg-slate-500 text-white flex px-6 py-4 justify-between items-center">
         <h1 className="text-xl font-bold">my app</h1>
         <ul className="flex gap-6">
         <li ><a href="#" className="hover:text-purple-500 cursor-pointer">Home</a></li>
        <li ><a href="#" className="hover:text-purple-500 cursor-pointer">About</a></li>
        <li ><a href="#" className="hover:text-purple-500 cursor-pointer">Contact</a></li>
         </ul>
         <button className="bg-red-300 hover:bg-red-600 rounded px-2 py-1">Login</button>
         </nav>
        </>
    )
}