import React,{useState, useContext} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import { useNavigate,Link,NavLink } from "react-router-dom"
import axios from 'axios'

import Header from '../layout/header/Header'

import UserContext from "../../context/userContext"

import Common  from '../../Common.js'

import './AuthStyle.css'

function ForgotPassword() {
  
  const [email,setEmail]= useState()
  const [error, setError] = useState()  
  const [success, setSuccess] = useState(1)
  
  const [message, setMessage] = useState("")

  const { userData,setUserData } = useContext(UserContext)

  const navigate = useNavigate()
  const base_url =Common.baseUrl
 
  const submitForgotPassword = async(e)=>{    
    try{
      e.preventDefault()
      const checkEmail = {email}
     
      const userResponse = await axios.post(base_url+'/forgotpassword', checkEmail)
      console.log("check response---"+userResponse.data)

      if(userResponse.data){
        console.log("rrrrrrr")
        //send reset password reset email 
        navigate("/forgotpasswordinfo")      
      }else{
        navigate("/signup") 
      }      

    } catch (err){     
      console.log("error login---")
    //  setMessage(err.response.data.msg)
      //setMessage("Error login")
    }
  };  
  return (
    <div className="bgimage">
      <Header/>
      <div className="pagemain">
        <p className="pagehead">FORGOT PASSWORD</p>
        <div className='pageinfo'>
            <p className="txtcolorred"> {message} </p>
            <Form onSubmit={submitForgotPassword}>          
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Control type="email" 
                  placeholder="Enter email"             
                  name="email"
                  onChange={e=>{                
                    setEmail(e.target.value)
                  }
                }/>
              </Form.Group>                            
              <Button variant="primary" type="submit">
                RESET PASSWORD
              </Button>              
            </Form>
        </div>
      </div>       
    </div>
  )
}

export default ForgotPassword