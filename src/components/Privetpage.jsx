import React from 'react'
import Addproduct from './addproduct';
import Login from './Login';
import { Navigate } from 'react-router-dom';

const Privetpage = ({children}) => {


    const token = JSON.parse(localStorage.getItem('token'));
    if (token && <Addproduct/>){
          return children;
    }
    else{
        return <Navigate to='/login' />
    }
}

export default Privetpage