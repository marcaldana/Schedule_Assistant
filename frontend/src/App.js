import React, { useState,useEffect } from 'react'
import './App.css';
// import './assets/css/style1.css'

import 'bootstrap/dist/css/bootstrap.min.css'
// import './assets/css/pagestyle.css'

import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'

import Home from './components/pages/home/Home'
import About from './components/pages/about/About'
import SignUp from './components/auth/SignUp'
import SignIn from './components/auth/SignIn'
import SignUpinfo from './components/auth/SignUpinfo'
import SignUpemail from './components/auth/SignUpemail'
import ForgotPassword from './components/auth/ForgotPassword'
import ForgotPasswordinfo from './components/auth/ForgotPasswordinfo'
import ResetPassword from './components/auth/ResetPassword'

import AdminMain from './components/admin/adminmain/AdminMain'
import AdminThanks from './components/admin/adminpages/AdminThanks'
import AdminDashboard from './components/admin/adminpages/AdminDashboard'

import UserMain from './components/userpages/UserMain'
import UserLabschedule from './components/userpages/UserLabschedule'
import UserLogout from './components/userpages/UserLogout'

import UserContext from './context/userContext'

import Common from './Common.js'

import axios from 'axios';

import Lightbox from "yet-another-react-lightbox";

function App() {

  const [userData,setUserData] = useState({
    token:undefined,
    userid:undefined,
    username:undefined,
    usertype:undefined,
    userstatus:undefined,
    isLoggedin:false
  })

  const base_url = Common.baseUrl  

 //check logged in function
  const checkLoggedIn = async () => {    
    let token = localStorage.getItem("auth-token")
   
    if(token === null){
      localStorage.setItem("auth-token", "")
      token = ""
    }   

    const tokenResponse = await axios.post(base_url+'/refresh', null, {headers: {"x-auth-token":token}})

    if(tokenResponse.data){
      //  const userRes = await axios.get(base_url+'/users/',{
      //     headers: {"x-auth-token":token}
      //   });
        
        setUserData({
          token,         
          userid:localStorage.getItem("userid"),
          username:localStorage.getItem("username"),
          useremail:localStorage.getItem("useremail"),
          usertype:localStorage.getItem("usertype"),
          userstatus:localStorage.getItem("userstatus"),
          isLoggedin:true
        })
    }     
  }

  useEffect(() => {  
    checkLoggedIn();
    
  }, [ ]);
  return (
    <Router>
    {!userData.isLoggedin ? ( 
      ''
      ) : ( 
        // ''
        console.log("logged in")
      )
    }
    <UserContext.Provider value={{ userData, setUserData}}>
      {/* Routes of the lab schedule application */}
      <Routes>
        <Route exact path="/" element={<Home />}/>
        <Route exact path="/signup" element={<SignUp/>}/>
        <Route exact path="/signin" element={<SignIn/>}/>
        <Route exact path="/about" element={<About/>}/>
        <Route exact path="/signupinfo" element={<SignUpinfo/>}/>
        <Route exact path="/signupemail" element={<SignUpemail/>}/>
        
        <Route exact path="/forgotpassword" element={<ForgotPassword/>}/>
        <Route exact path="/forgotpasswordinfo" element={<ForgotPasswordinfo/>}/>
        <Route exact path="/resetpassword" element={<ResetPassword/>}/>

        <Route exact path="/admindashboard" element={<AdminDashboard />}/>
        <Route exact path="/adminmain" element={<AdminMain />}/>
        <Route exact path="/adminthanks" element={<AdminThanks />}/>

        <Route exact path="/usermain" element={<UserMain />}/>
        <Route exact path="/userlabschedule" element={<UserLabschedule />}/>
        <Route exact path="/userlogout" element={<UserLogout />}/>
               
      </Routes>
    
    </UserContext.Provider>
  </Router>
  );
}

export default App;