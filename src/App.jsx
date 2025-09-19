import React, { useState } from 'react'
import Form from './Component/Form'
import { FormContext } from './Provider/FormContext'

function App() {

  const [formInput, setFormInput] = useState({email: '', password: ''});
  return (
    <>
    <FormContext.Provider value={{formInput, setFormInput}}>
      <Form/> 
    </FormContext.Provider>
    </>
  )
}

export default App