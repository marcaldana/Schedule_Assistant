import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom"

import UserContext from "../../../context/userContext"

import AdminHeader from '../adminlayout/AdminHeader'
import AdminFooter from '../adminlayout/AdminFooter'

import AdminUser from '../adminpages/AdminUser'
import AdminDashboard from '../adminpages/AdminDashboard'
import AdminDepartment from '../adminpages/AdminDepartment'
import AdminCourses from '../adminpages/AdminCourses'
import AdminLabtype from '../adminpages/AdminLabtype'
import AdminBuildinginfos from '../adminpages/AdminBuildinginfos'
import AdminTerm from '../adminpages/AdminTerm'
import AdminLab from '../adminpages/AdminLab'
import AdminLabschedule from '../adminpages/AdminLabschedule'

import AdminThanks from '../adminpages/AdminThanks'

import Button from "react-bootstrap/Button";

import '../adminmain/AdminMain.css'

//Admin main page including left menu
function AdminMain() {   
    //Set the urlinfo usestate
    const [urlInfo, setUrlInfo] = useState(""); 

    let dval = ''
    if(urlInfo === '/adminthanks'){
      dval = 'dispnone'
    }else{
      dval = 'dispblock'
    }
    const navigate = useNavigate();
  
    const { userData,setUserData } = useContext(UserContext);

    if(userData.token === ""){
        userData.userid = ""
        userData.usertype = ""
        userData.userstatus = ""
        localStorage.removeItem('auth-token');
        setUserData({
            token: undefined,
            userid: undefined,
            usertype: undefined,
            userstatus: undefined,
            isLoggedin:false
        });
        
        navigate("/adminrelogin")
    }

    const logout = () => {
      localStorage.removeItem('auth-token');
      setUserData({
        token: undefined,
        userid: undefined,
        username: undefined,
        usertype: undefined,
        userstatus: undefined,
        isLoggedin:false
      });     
      
      navigate("/adminthanks")
      
    };

    useEffect(() => { 
        
        }, [userData]);     

  return (
    <div>        
        <div className="container-fluid overflow-hidden">
            <div className="row vh-100 overflow-auto">
                                   
                <div className={`col-12 col-sm-3 col-xl-2 px-sm-2 px-0 bg-dark d-flex sticky-top `}>
                    <div className={`d-flex flex-sm-column flex-row flex-grow-1 align-items-center align-items-sm-start px-3 pt-2 text-white ${dval}`}>
                        <a href="/adminmain" className="d-flex align-items-center pb-sm-3 mb-md-0 me-md-auto text-white text-decoration-none">
                            <span className="fs-5">LabSchedule</span>
                        </a>
                        {/* admin */}
                        { userData.usertype == '1' &&      

                        <ul className="nav nav-pills flex-sm-column flex-row flex-nowrap flex-shrink-1 flex-sm-grow-0 flex-grow-1 mb-sm-auto mb-0 justify-content-center align-items-center align-items-sm-start" id="menu">
                             <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/admindashboard'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Dashboard</span>
                                </Button>
                            </li>                      
                            <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/adminuser'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Users</span>
                                </Button>
                            </li> 
                            <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/admindepartment'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Department</span>
                                </Button>
                            </li> 
                            <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/admincourses'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Courses</span>
                                </Button>
                            </li> 
                            <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/adminlabtype'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Labtype</span>
                                </Button>
                            </li> 
                            <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/adminbuildinginfos'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">BuildingInfo</span>
                                </Button>
                            </li>                           
                            <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/adminterm'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Term</span>
                                </Button>
                            </li>  
                            <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/adminlab'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Lab</span>
                                </Button>
                            </li> 
                            <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/adminlabschedule'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Labschedule</span>
                                </Button>
                            </li>                                            
                            <li>                            
                            <Button onClick={logout}
                                  className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Logout</span>
                                </Button>
                            </li>
                        </ul>
                        } 
                        {/* faculty */}
                        { userData.usertype == '2' && 
                            <ul className="nav nav-pills flex-sm-column flex-row flex-nowrap flex-shrink-1 flex-sm-grow-0 flex-grow-1 mb-sm-auto mb-0 justify-content-center align-items-center align-items-sm-start" id="menu">
                                {/* <li>                               
                                <Button onClick={()=> {                                    
                                    // let ulink = '/userdashboard'                                    
                                    let ulink = '/' 
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">testfaculty</span>
                                </Button>
                            </li> */}
                            <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/adminlabschedule'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Labschedule</span>
                                </Button>
                            </li>  
                            <li>                            
                            <Button onClick={logout}
                                  className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Logout</span>
                                </Button>
                            </li>
                            </ul>
                        }
                        {/* student user */}
                        { userData.usertype == '3' && 
                            <ul className="nav nav-pills flex-sm-column flex-row flex-nowrap flex-shrink-1 flex-sm-grow-0 flex-grow-1 mb-sm-auto mb-0 justify-content-center align-items-center align-items-sm-start" id="menu">
                                <li>                               
                                <Button onClick={()=> {                                    
                                    let ulink = '/adminlabschedule'                                    
                                    setUrlInfo(ulink)
                                    }} 
                                className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Labschedule</span>
                                </Button>
                            </li> 
                            <li>                            
                            <Button onClick={logout}
                                  className="nav-link px-sm-0 px-2">
                                    <i className="fs-5 bi-speedometer2"></i><span className="ms-1 d-none d-sm-inline">Logout</span>
                                </Button>
                            </li>
                            </ul>
                        }

                    </div>
                </div>
                
                <div className="col d-flex flex-column h-sm-100">
                    {/* <AdminHeader />  */}
                    <p className="admintop"><h6>Hi {userData.username}</h6></p>
                    { urlInfo === '/admindashboard' &&
                        <AdminDashboard />
                     }
                     { urlInfo === '/adminuser' &&
                        <AdminUser />
                     }
                     { urlInfo === '/admindepartment' &&
                        <AdminDepartment />
                     }
                     { urlInfo === '/admincourses' &&
                        <AdminCourses />
                     } 
                     { urlInfo === '/adminlabtype' &&
                        <AdminLabtype />
                     }  
                     { urlInfo === '/adminbuildinginfos' &&
                        <AdminBuildinginfos />
                     } 
                     { urlInfo === '/adminterm' &&
                        <AdminTerm />
                     } 
                     { urlInfo === '/adminlab' &&
                        <AdminLab />
                     } 
                     { urlInfo === '/adminlabschedule' &&
                        <AdminLabschedule />
                     }                                     
                     { urlInfo === '/adminthanks' &&
                        <AdminThanks />                        
                     }
                                        
                    {/* { urlInfo === '/userdashboard' &&
                        <UserDashboard />
                     }                     */}
                    <AdminFooter />
                </div>
            </div>                
        </div>
    </div>
  )
}

export default AdminMain