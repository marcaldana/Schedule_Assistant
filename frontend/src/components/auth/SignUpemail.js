import React,{useState} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate,Link,NavLink } from "react-router-dom"
import axios from 'axios'

import './AuthStyle.css'
import Common  from '../../Common.js'

import Header from '../layout/header/Header'

function SignUpemail() {
 
  const navigate = useNavigate()
  const base_url =Common.baseUrl  

  return (
    <div className="bgimage">
      <Header/>
      <div className="pagemain">
        <p className="pagehead">REGISTRATION</p>
        <div className='pageinfo1'>
            <p className='infotext'>
                THE EMAIL ADDRESS HAS ALREADY BEEN REGISTERED
            </p> 
            <p className='infotext'>PLEASE TRY RESETTING YOUR PASSWORD</p>          
            <p className='txtcenter'>THANK YOU</p>  
            <p className='txtcenter'>
                <button>RESET PASSWORD</button>
            </p>              
        </div>
      </div>      
    </div>
     )
}

export default SignUpemail