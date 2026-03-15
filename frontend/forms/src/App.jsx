
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './components/Register'
import SignIn from './components/SignIn'
import Users from './components/Users'


function App() {

  return(
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Register/>} />
      <Route path='/signin' element={<SignIn/>} />
      <Route path='/users' element={<Users/>} />

    </Routes>
    </BrowserRouter>
  )
}

export default App
