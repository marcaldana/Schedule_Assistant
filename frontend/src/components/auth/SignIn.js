
import React,{useState, useContext} from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import { useNavigate,Link,NavLink } from "react-router-dom"
import axios from 'axios'

import Header from '../layout/header/Header'

import UserContext from "../../context/userContext"

import Common  from '../../Common.js'

import './AuthStyle.css'

function SignIn() {
  
  const [email,setEmail]= useState()
  const [password, setPassword] = useState()
  const [error, setError] = useState()  
  const [usertype, setUsertype] = useState(0)
  const [userstatus, setUserstatus] = useState(0)
  const [success, setSuccess] = useState(1)
  
  const [message, setMessage] = useState("")

  const { userData,setUserData } = useContext(UserContext)

  const navigate = useNavigate()
  const base_url =Common.baseUrl
 
  const submitSignIn = async(e)=>{    
    try{
      e.preventDefault()
      const loginUser = {email,password}
     
      const loginResponse = await axios.post(base_url+'/login', loginUser)
      console.log("login response---"+loginResponse.data)

      // console.log("uname--"+loginResponse.data.user.name)
      // console.log("uemail-"+loginResponse.data.user.email)
      // console.log("utype--"+loginResponse.data.user.usertype)
      // console.log("ustatus--"+loginResponse.data.user.status)

      if(loginResponse.data){
        console.log("rrrrrrr")
        setUserData({
          token:loginResponse.data.access_token,         
          userid:loginResponse.data.user.id,
          username:loginResponse.data.user.name,
          useremail:loginResponse.data.user.email,
          usertype:loginResponse.data.user.usertype,
          // usertype:"admin",
          userstatus:loginResponse.data.user.status,
          // userstatus:1,
          isLoggedin:true
        })
        
        // loginResponse.data.utype = "admin"
        // loginResponse.data.ustatus = 1
        // loginResponse.data.ustatus = 1

        localStorage.setItem("auth-token", loginResponse.data.access_token)
        localStorage.setItem("userid", loginResponse.data.user.id)
        localStorage.setItem("username", loginResponse.data.user.name)
        localStorage.setItem("useremail", loginResponse.data.user.email)
        localStorage.setItem("usertype", loginResponse.data.user.usertype)
        localStorage.setItem("userstatus", loginResponse.data.user.status)
        setUsertype(loginResponse.data.user.usertype)
        setUserstatus(loginResponse.data.user.status)
        
        if(loginResponse.data.user.usertype == 1 && loginResponse.data.user.status == 1){       
          setSuccess(1)
          // setUsertype(loginResponse.data.user.usertype)
          // setUserstatus(loginResponse.data.user.status)
          // setMessage("Waiting for approval") 
        }
        if(loginResponse.data.user.status == 0){       
          setSuccess(2)
          setMessage("Waiting for approval") 
        }

        console.log("userdata--"+userData)
      }      

    } catch (err){     
      console.log("error login---")
    //  setMessage(err.response.data.msg)
      //setMessage("Error login")

    }
  };
  console.log("userdataffff--"+userData)
  let msg = ''
  console.log("usertype--"+usertype)
  console.log("userstatus--"+userstatus)
  console.log("success--"+success)
  // if(usertype == 1 && userstatus == 1){
  if(usertype == 1){
  //if(success == 1){
    navigate("/adminmain")         
  }else if((usertype == 2 && userstatus == 1) || (usertype == 3 && userstatus == 1)){
    //if(success == 1){
      navigate("/usermain")         
  }else{
    if(success == 1){
      msg = ""      
    }else if(success == 2){
      msg = "waiting for approval"      
    }else{
      msg = ''      
    }    
  }  

  return (
    <div className="bgimage">
      <Header/>
      <div className="pagemain">
        <p className="pagehead">SIGN IN</p>
        <div className='pageinfo'>
            <p className="txtcolorred"> {message} </p>
            <Form onSubmit={submitSignIn}>          
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Control type="email" 
                  placeholder="Enter email"             
                  name="email"
                  onChange={e=>{                
                    setEmail(e.target.value)
                  }
                }/>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Control type="password" 
                  placeholder="Password"               
                  name="password"
                  onChange={e=>{
                    setPassword(e.target.value)
                  }
                }/>
              </Form.Group>
              
              <Button variant="primary" type="submit">
                Login
              </Button>
              <Link to="/forgotpassword" className='textdecoration'>ForgotPassword</Link>
            </Form>
        </div>
      </div>    
      {/* <div className="authmain">
          <h2 className="txtwhite">SignIn</h2>
          <p className="txtcolorred"> {message} </p>
            <Form onSubmit={submitSignIn}>          
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Control type="email" 
                  placeholder="Enter email"             
                  name="email"
                  onChange={e=>{                
                    setEmail(e.target.value)
                  }
                }/>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Control type="password" 
                  placeholder="Password"               
                  name="password"
                  onChange={e=>{
                    setPassword(e.target.value)
                  }
                }/>
              </Form.Group>
              
              <Button variant="primary" type="submit">
                Submit
              </Button>
              
            </Form>
        </div> */}
    </div>
  )
}

export default SignIn