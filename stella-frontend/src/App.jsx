import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/loginPage'
import RegisterPage from './pages/registerPage'
import AdminDashboard from './pages/admin/adminDashboard'
import { Toaster } from 'react-hot-toast'
import HomePage from './pages/storeFront/HomePage'

function App() {
  return (
    <BrowserRouter>
    <Toaster position = "top-right"/>
      <div className='w-full h-[100vh] flex justify-center items-center'>

        <Routes path="/">
          <Route path ="/*" element={<HomePage/>} />
          <Route path = "/admin/*" element={<AdminDashboard/>}/>
          <Route path ="/register" element={<RegisterPage/>} />
          <Route path ="/login" element={<LoginPage/>} />
        </Routes>

      </div>
    </BrowserRouter>
    
  )
}

export default App
