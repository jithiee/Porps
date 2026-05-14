import React from 'react';
import Register from '../features/Register';

const RegisterPage = () => {

   const handleAlert=()=>{
    alert('Register successfull ')
   } 
  return (
    <div>
      <Register  handleAlert={handleAlert} />
    </div>
  );
}

export default RegisterPage;
