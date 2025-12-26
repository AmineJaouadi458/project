import { BrowserRouter, Routes ,Route} from "react-router"
import Home from "./pages/Home"
import Cars from "./pages/Cars"
import SingleCar from "./pages/SingleCar"
import Navbar from "./components/Navbar"
import SignUp from "./pages/SignUp"
import SignIn from "./pages/SignIn"
import { useEffect } from "react"
import { useAuthstore } from "./store"

function App() {
  const refresh = useAuthstore((state) => state.refresh);
  useEffect(function(){
    refresh()
  },[])
  return (
    <>
   <BrowserRouter>
          <Navbar/>
 
      <Routes>
        <Route path="/" element={<Home />}/>
          <Route  path='/car' element={<Cars/>}/>
          <Route  path='/SingleCard' element={<SingleCar/>}/>
          <Route  path='/Signup' element={<SignUp/>}/>
          <Route  path='/Signin' element={<SignIn/>}/>
          <Route  path='/SingleCar/:id' element={<SingleCar/>}/>



        </Routes>
    
    
    </BrowserRouter>
    </>
  )
}

export default App
