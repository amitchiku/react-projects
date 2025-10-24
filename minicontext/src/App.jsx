
 import React from 'react'
import Usercontextprovider from './context/Usercontextprovider'
import Login from './components/login'
import Profile from './components/profile'




function App() {
 

  return (
    <Usercontextprovider>
     <h1>focus on carrier building </h1>
     <Login />
     <Profile />
    </Usercontextprovider>
  )
}

export default App
