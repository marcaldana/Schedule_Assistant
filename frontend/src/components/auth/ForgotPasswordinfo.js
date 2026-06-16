import React,{useState} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate,Link,NavLink } from "react-router-dom"
import axios from 'axios'

import './AuthStyle.css'
import Common  from '../../Common.js'

import Header from '../layout/header/Header'

function ForgotPasswordinfo() {
 
  const navigate = useNavigate()
  const base_url =Common.baseUrl  

  return (
    <div className="bgimage">
      <Header/>
      <div className="pagemain">
        <p className="pagehead">REGISTRATION</p>
        <div className='pageinfo'>
            <p className='infotext'>
                PLEASE CHECK YOUR EMAIL
            </p>
            <p className='infotext'>
                PLEASE CLICK THE RESET LINK THAT WILL ALLOW YOU TO RESET YOUR PASSWORD
            </p>
            <Link to="/resetpassword" className='textdecoration'>ResetPassword</Link>
           <p className='txtcenter'>THANK YOU</p>              
        </div>
      </div>      
    </div>
     )
}

export default ForgotPasswordinfo