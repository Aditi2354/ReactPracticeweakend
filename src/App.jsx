

import Props from './Props.jsx'
import Change from './setChange.jsx'
import Parent from './Parent.jsx'
import Navbar from './Navbar.jsx'
import Basicform from './Formik.jsx'
import Counter from './UseEffect.jsx'
import ProductPage from './Products.jsx'
import Loginform from './Login.jsx'
function App() {
 
const obj={
  name:"Aditi",
  age : 24
}
  return (
    <>
    <div ><Navbar/></div>
    <div >
    <Props user ={obj}/>
    <Change/>
    </div>
    <div>
      <Parent/>
    </div>
      <div>
        <Basicform/>
      </div>
      <div>
        <Counter/>
      </div>
      <div>
        <ProductPage/>
      </div>
      <br></br>
      <br></br>
      <div><Loginform/></div>
    </>
  )
}

export default App
