import { useState } from 'react'

import './App.css'
import Counter from './Components/Counter'
import Greeting from './Components/Greeting'
import TadoList from './Components/TadoList'
import RegistrationForm from './Components/RegisterForm'

function App() {


  return (
    <>
 <Counter />
<Greeting/>
<Greeting name="Ali" age={17} />
<TadoList />
<RegistrationForm />
    </>
  )
}

export default App
