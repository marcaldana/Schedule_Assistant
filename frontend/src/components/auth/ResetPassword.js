import React,{useState, useContext} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import { useNavigate,Link,NavLink } from "react-router-dom"
import axios from 'axios'

import Header from '../layout/header/Header'

import UserContext from "../../context/userContext"

import Common  from '../../Common.js'

import './AuthStyle.css'

function ResetPassword() {
  
  const [password,setPassword]= useState()
  const [confirmpassword,setConfirmpassword]= useState()
  const [error, setError] = useState()  
  const [success, setSuccess] = useState(1)
  
  const [message, setMessage] = useState("")

  const { userData,setUserData } = useContext(UserContext)

  const navigate = useNavigate()
  const base_url =Common.baseUrl
 
  const submitResetPassword = async(e)=>{    
    try{
      e.preventDefault()
      const checkInfo = {password,confirmpassword}
     
      // check the passwords are same 
      // if true then reset th epassword inthe database
      // display the sign in page

      const dataResponse = await axios.post(base_url+'/resetpassword', checkInfo)
      console.log("check response---"+dataResponse.data)

      if(dataResponse.data){
        console.log("password resetting")
        //reset the password in database 
        //display the login page
        navigate("/signin")      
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
        <p className="pagehead">RESET PASSWORD</p>
        <div className='pageinfo'>
            <p className="txtcolorred"> {message} </p>
            <Form onSubmit={submitResetPassword}>          
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Control type="password" 
                  placeholder="New password"             
                  name="password"
                  onChange={e=>{                
                    setPassword(e.target.value)
                  }
                }/>
              </Form.Group>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Control type="password" 
                  placeholder="Confirm password"             
                  name="confirmpassword"
                  onChange={e=>{                
                    setConfirmpassword(e.target.value)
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

export default ResetPassword