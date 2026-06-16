import React,{useState} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate,Link,NavLink } from "react-router-dom"
import axios from 'axios'

import './AuthStyle.css'
import Common  from '../../Common.js'

import Header from '../layout/header/Header'

function SignUpinfo() {
 
  const navigate = useNavigate()
  const base_url =Common.baseUrl  

  return (
    <div className="bgimage">
      <Header/>
      <div className="pagemain">
        <p className="pagehead">REGISTRATION</p>
        <div className='pageinfo'>
           <ul className='infotext'>
            <li>YOUR REQUEST HAS BEEN SENT</li>
            <li>PLEASE ALLOW 24 HOURS TO APPROVE YOUR REQUEST</li>
            <li>YOUR REQUEST HAS BEEN SENT</li>
            <li>YOUR REQUEST HAS BEEN SENT</li>
           </ul> 
           <p className='txtcenter'>THANK YOU</p>              
        </div>
      </div>      
    </div>
     )
}

export default SignUpinfo