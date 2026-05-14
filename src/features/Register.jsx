import React from 'react';
import Button from '../component/Button';


const Register = ({handleAlert}) => {
  return (
    <div>
      <h1>Register</h1> 
       <form action="">
        <input type="text" name="" id="" placeholder='Enter username' /> <br /> <br />
        <input type="email" name="" id="" placeholder='Enter email'/>    
    <br /> <br />

    <Button
     buttonText='Register Button'
     bgColor='green'
     textColor='white'
     onClick={handleAlert}
    />

    </form> 
    <br />
    <hr />
    </div>
  );
}

export default Register;
