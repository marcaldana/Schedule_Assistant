import React,{ useState, useMemo, useEffect, useContext } from 'react';
import { useNavigate,Link } from "react-router-dom"
import DataTable , { createTheme } from 'react-data-table-component';

// import { Modal, Button, Form } from "react-bootstrap";

import 'bootstrap/dist/css/bootstrap.min.css';
import './adminpages.css'

import Common  from '../../../Common.js'
import UserContext from "../../../context/userContext"

import { Button,Form, 
  Modal, ModalHeader, ModalBody, ModalFooter,
  FormGroup,  Input,  Label,
  ListGroup, ListGroupItem, 
  ListGroupItemHeading, ListGroupItemText } from 'reactstrap';

import axios from "axios";
import { left } from '@popperjs/core';

import { confirmAlert } from 'react-confirm-alert'; // Import
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css

// createTheme creates a new theme named solarized that overrides the build in dark theme
createTheme('solarized', {
  text: {
    primary: '#268bd2',
    secondary: '#2aa198',
  },
  background: {
    default: '#f7f5f5',
  },
  context: {
    background: '#cb4b16',
    text: '#FFFFFF',
  },
  divider: {
    default: '#ccc',
  },
  action: {
    button: 'rgba(0,0,0,.54)',
    hover: 'rgba(0,0,0,.08)',
    disabled: 'rgba(0,0,0,.12)',
  },
  heading:{
    textalign:'left'
  }
}, 'dark');


function AdminUser(args) {

  const [selectedRows, setSelectedRows] = useState([]);
  const [users, setUsers] = useState([]);
  const [userinfo, setUserinfo] = useState([]);
  
  const base_url =Common.baseUrl

  const [modal, setModal] = useState(false);

  const toggle = () => setModal(!modal);
  const handleClose = () => setModal(false);

  const [show, setShow] = useState(false);
  const toggleadd = () => setShow(!show);
  const handleOff = () => setShow(false);
  const handleOn = () => setShow(true);

  const [isActive, setIsActive] = useState(false);

  const [totalRows, setTotalRows] = useState(0);

  const [perPage, setPerPage] = useState(10);

  const [inputs, setInputs] = useState({
    name: "", 
    email: "",
    usertype:"",    
    status:"",  
  });

  const { userData,setUserData } = useContext(UserContext)

  const dataChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });    
  };

  const handleChange = value => {
    setSelectedRows(value);
  }

  const viewRow = (e) => {
   
    const userid = e.target.id  
    console.log("userid--"+userid)  
    setModal(!modal);
    setUserinfo(userid)
    getDataInfo(userid)    
    
  }
  
  const getDataInfo = async(userid)=>{
    let uid = userid
    console.log("uid--"+uid)
    let payload = { uid }
    console.log("datainfo--"+payload)
    await axios        
        .post(base_url+"/users/getUser", payload,{
            headers: {'Content-Type': 'application/json',
                       'Authorization': 'Bearer '+userData.token
                     }
         }) 
        .then(res => {  
            console.log("response---"+res.data) 
            // console.log("response---"+res.data[0].name) 
            // alert(res.data[0])                
            setUserinfo(res.data[0]);         
        })
        .catch((error) => {
            console.log(error);
        })
        console.log("userinfo--"+userinfo)
        console.log("userinfo--"+userinfo.name)
  }

  const userActivate = async (uid) => {   
    console.log("uuuu=="+uid)
    // let payload = { uid: uid };
    let payload = { uid };
    await axios         
         .post(base_url+"/users/updstatus", payload,{
         // .get(base_url+"/users/updstatus/"+uid,{
            headers: {'Content-Type': 'application/json',
                      'Authorization': 'Bearer '+userData.token
                    }
        }) 
        .then(function (response) {           
            console.log("update status--"+response);
            getData()                
        })
        .catch(function (error) {
            console.log(error);
        });     
  };

  const columns = useMemo(
    () => [    
      {
        name: 'Name',
        selector: row => row.name,
        sortable: true,
        grow: 1,
        maxWidth: 400,
        minWidth: 140,
        width: 200,
        // className: "namecolumn",
       },
       {
        name: 'Email',
        selector: row => row.email,
        sortable: true,
        grow: 1,
        maxWidth: 300,
        minWidth: 140,
        width: 100,
       },        
      {
        name: 'usertype',
        selector: row => row.usertype,
        sortable: true,
        grow: 1,
        maxWidth: 200,
        minWidth: 100,
        width: 50,
       },      
      {
        name:"Action",
        maxWidth: 400,
        minWidth: 140,
        width: 300,
        cell: (row) => <div className="btn-group" role="group" aria-label="Basic example">
          <button 
            type="button" 
            id={row.id}             
            onClick={(e)=>{             
              viewRow(e)
            }}
          className="btn btn-primary">View</button> &nbsp;&nbsp;

          {
            (row.status == 0)?            
            <button className="btnstyle" onClick={()=>userActivate(row.id)} sx={{ mt: "auto" , fontSize: 10, fontWeight: 'bold'}}>
                Pending
              </button>
                
            : <p className="txtclr">Activated</p>}  

           {/* <button 
            type="button" 
            id={row._id}             
            onClick={(e)=>{             
              deleteRow(e)
            }}
          className="btn btn-danger">Delete</button> 
                     */}
      </div>,
        ignoreRowClick: true,
        allowOverflow: true,
        selector: false
      },
    ],[],
    );

const getData = async()=>{ 
  //console.log("hhhh") 
  console.log("user token--"+userData.token)
  // const headers = { 'Authorization': 'Bearer my-token' };
  const headers = { 'Authorization': 'Bearer '+userData.token };
    return await axios
        // .get(base_url+"/getUsers")   
        // .get(base_url+"/user") 
        // .get(base_url+"/userdata")   
        // .get(base_url+"/useralldata")  
        .get(base_url+"/users", { headers })     
        .then(res => {  
          console.log(res.data)             
          setUsers(res.data);
          setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })
  }

  let showTextbox = ()=>{    
    setIsActive(true)
  }

  useEffect(() => {
      getData();    
  }, []);

  return (
    <div className="stationpage">
     
        <DataTable
            title="User Info"
             data={users}            
             columns={columns}
             //theme="dark"
             theme="solarized"
             selectableRows
             pagination
             paginationServer
             paginationTotalRows={totalRows}
             onSelectedRowsChange={handleChange}  
          
         />
        {/* Stations view pop up */}
        <Modal isOpen={modal} toggle={viewRow} {...args}>        
          <ModalHeader toggle={handleClose}>User View</ModalHeader>
          <ModalBody>
          <div className="sinfo">           
            <ListGroup>
              {userinfo.name &&
                <ListGroupItem active>
                  <ListGroupItemHeading className="viewsubhead">User Name</ListGroupItemHeading>
                  <ListGroupItemText>
                  {userinfo.name} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {userinfo.email &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">User Email</ListGroupItemHeading>
                  <ListGroupItemText>
                  {userinfo.email}
                  </ListGroupItemText>                  
                </ListGroupItem>
              }
              {userinfo.usertype &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">User Type</ListGroupItemHeading>
                  <ListGroupItemText>
                  {userinfo.usertype}
                </ListGroupItemText>
                </ListGroupItem>
              }
               
            </ListGroup>
            </div>            
          </ModalBody>
          <ModalFooter>           
            
            <Button color="secondary" onClick={handleClose}>
              Cancel
            </Button>
          </ModalFooter>
       </Modal>

    </div>
  )
}

export default AdminUser

// import React,{ useState, useMemo, useEffect } from 'react';
// import { useNavigate,Link } from 'react-router-dom';

// import axios from 'axios'
// import Common  from '../../../Common.js'

// function AdminUser() {
//     // const [userdetail,setUserdetail] =  useState([])

//     // const navigate = useNavigate()
//     // const base_url =Common.baseUrl

//     // const fetchUserDetails = async(e)=>{
//     //     try{
//     //         // e.preventDefault()
                     
//     //         const userResponse = await axios.post(base_url+'/me')
//     //         console.log(userResponse.data)

//     //         if(userResponse.data){
//     //           console.log("uuuuuuu")
//     //           setUserdetail(userResponse.data)                  
//     //         }      
      
//     //       } catch (err){     
//     //         console.log("error user data---")
//     //       //  setMessage(err.response.data.msg)
//     //         //setMessage("Error login")
      
//     //       }
//     // }

//     // fetchUserDetails()

//     // useEffect(()=>{
//     //     fetchUserDetails()
//     // },[])

//   return (
//     <div>User details</div>
//   )
// }

// export default AdminUser
