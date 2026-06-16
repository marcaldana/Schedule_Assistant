import React,{ useState, useMemo, useEffect } from 'react';
import { useNavigate,Link } from 'react-router-dom';

import axios from 'axios'
import Common  from '../../../Common.js'

function AdminDashboard() {
    // const [userdetail,setUserdetail] =  useState([])

    // const navigate = useNavigate()
    // const base_url =Common.baseUrl

    // const fetchUserDetails = async(e)=>{
    //     try{
    //         // e.preventDefault()
                     
    //         const userResponse = await axios.post(base_url+'/me')
    //         console.log(userResponse.data)

    //         if(userResponse.data){
    //           console.log("uuuuuuu")
    //           setUserdetail(userResponse.data)                  
    //         }      
      
    //       } catch (err){     
    //         console.log("error user data---")
    //       //  setMessage(err.response.data.msg)
    //         //setMessage("Error login")
      
    //       }
    // }

    // fetchUserDetails()

    // useEffect(()=>{
    //     fetchUserDetails()
    // },[])

  return (
    <div>Dashboard</div>
  )
}

export default AdminDashboard
