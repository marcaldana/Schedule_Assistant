import React,{ useState, useMemo, useEffect } from 'react';
import { useNavigate,Link } from "react-router-dom"
import DataTable , { createTheme } from 'react-data-table-component';

// import { Modal, Button, Form } from "react-bootstrap";

import 'bootstrap/dist/css/bootstrap.min.css';
import './adminpages.css'

import Common  from '../../../Common.js'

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

  const dataChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });    
  };

  const handleChange = value => {
    setSelectedRows(value);
  }

  const viewRow = (e) => {
   
    const userid = e.target.id    
    setModal(!modal);
    setUserinfo(userid)
    getDataInfo(userid)    
    
  }
  
  const getDataInfo = async(userid)=>{
    let uinfo = userid
   
    await axios        
        .post(base_url+"/users/getUser", { userinfo1:uinfo }) 
        .then(res => {           
            setUserinfo(res.data);         
        })
        .catch((error) => {
            console.log(error);
        })
  }

  const userActivate = async (uid) => {   
    
    let payload = { uid: uid };
    await axios         
        .post(base_url+"/users/updstatus", payload,{
            headers: {'Content-Type': 'application/json'}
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
       },
       {
        name: 'Email',
        selector: row => row.email,
        sortable: true,
        grow: 1,
       },        
      {
        name: 'usertype',
        selector: row => row.usertype,
        sortable: true,
        grow: 1,
       },      
      {
        name:"Action",
        cell: (row) => <div className="btn-group" role="group" aria-label="Basic example">
          {/* <button 
            type="button" 
            id={row._id}             
            onClick={(e)=>{             
              viewRow(e)
            }}
          className="btn btn-primary">View</button> &nbsp;&nbsp; */}

          {
            (row.status == 0)?            
            <button className="btnstyle" onClick={()=>userActivate(row._id)} sx={{ mt: "auto" , fontSize: 11, fontWeight: 'bold'}}>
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
    return await axios
        .get(base_url+"/users/getUsers")        
        .then(res => {               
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
             // theme="dark"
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
                  <ListGroupItemHeading className="viewsubhead">Site No</ListGroupItemHeading>
                  <ListGroupItemText>
                  {userinfo.name} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {userinfo.email &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Site Name</ListGroupItemHeading>
                  <ListGroupItemText>
                  {userinfo.email}
                  </ListGroupItemText>                  
                </ListGroupItem>
              }
              {userinfo.usertype &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Tube Type</ListGroupItemHeading>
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
