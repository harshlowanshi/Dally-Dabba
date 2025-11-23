import React from 'react'
import Navbar from './componet/Navbar'
import Fooder from './componet/Fooder'
import {ToastContainer} from "react-toastify"
import Home from './pages/Home'
import {BrowserRouter as Router ,Routes,Route} from "react-router-dom"
import Register from './pages/Register'
import ViewMeal from './pages/ViewMeal'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import UserOrders from './pages/UserOrders'
import AdminDash from './pages/admin/AdminDash'
import AdminUser from './pages/admin/AdminUser'
import AdminMeals from './pages/admin/AdminMeals'
import AdminRatings from './pages/admin/AdminRatings'
import Meals from './pages/meals'
import Login from './pages/Login'

const App = () => {
  return (
    <Router>
      <div className='min-h-screen bg-white'>
<Navbar/>
<Routes>
<Route path='/' element={<Home/>} />
<Route path='/login' element={<Login/>} />
<Route path='/register' element={<Register/>} />
<Route path='/meals' element={<Meals/>} />
<Route path='/meal/:id' element={<ViewMeal/>} />
<Route path='/cart' element={<Cart/>} />
<Route path='/my-profile' element={<Profile/>} />
<Route path='/my-orders' element={<UserOrders/>} />
<Route path='/admin' element={<AdminDash/>} />
<Route path='/admin/users' element={<AdminUser/>} />
<Route path='/admin/meals' element={<AdminMeals/>} />
<Route path='/admin/ratings' element={<AdminRatings/>} />
</Routes>
<ToastContainer/>
<Fooder/>
    </div>
    </Router>
     
  )
}

export default App
