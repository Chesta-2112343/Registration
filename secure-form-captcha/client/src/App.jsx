import {BrowserRouter,Routes,Route} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import Register from './Register'
import Users from './Users'
import UpdateUser from './UpdateUser'
import Login from './Login'   

function App() {
  return (
    <div>
       <BrowserRouter>
           <Routes>
              <Route path='/' element={<Register />}></Route>
               <Route path='/login' element={<Login />}></Route>
               <Route path='/Users' element={<Users />}></Route>
              <Route path='/update/:id' element={<UpdateUser />}></Route>  
           </Routes>
       </BrowserRouter>
    </div>
  )
}

export default App
