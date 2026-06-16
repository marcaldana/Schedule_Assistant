import React,{ useState, useMemo, useEffect, useContext } from 'react';
import { useNavigate,Link } from "react-router-dom"
import DataTable , { createTheme } from 'react-data-table-component';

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
    // default: '#f7f5f5',
    default: '#fff',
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


function AdminCourses(args) {

  const [selectedRows, setSelectedRows] = useState([]);
  const [res, setRes] = useState([]);  
  const [resdept, setResdept] = useState([]);
  const [resterm, setResterm] = useState([]);
  const [resinfo, setResinfo] = useState([]);
  const [datainfo, setDatainfo] = useState(""); 
  const [dept, setDept] = useState(""); 
  const [termid, setTermid] = useState(""); 
  

  const base_url = Common.baseUrl

  const [modal, setModal] = useState(false);

  const toggle = () => setModal(!modal);
  const handleClose = () => setModal(false);

  const [show, setShow] = useState(false);
  const toggleadd = () => setShow(!show);
  const handleOff = () => setShow(false);
  const handleOn = () => setShow(true);

  const [isActive, setIsActive] = useState(false);

  //const [name, setName] = useState("");
  //const [description, setDescription] = useState("");
  
  const [totalRows, setTotalRows] = useState(0);
  
  //csv file information
  const [inputs, setInputs] = useState({
    
    name: "",
    description:"", 
    department_id:"",
    term_id:""
    
  });

  const { userData,setUserData } = useContext(UserContext)
  //const [departmentinfo, setDepartmentinfo] = useState("");
  
  const dataChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });    
  };

  const handleChange = value => {
    setSelectedRows(value);
  }

  const viewRow = (e) => {    
    const dataid = e.target.id 
   
    setModal(!modal);
    setDatainfo(dataid)
    getDataInfo(dataid)     
    
  }
  //Get department data
  const getDataInfo = async(dataid)=>{
    let courseid = dataid
    let payload = { courseid }  
    //console.log("payload---"+payload)
    await axios        
        .post(base_url+"/courses/getData", payload,{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        }) 
        .then(res => {
            console.log("response dataaaaa--"+res.data)            
            // setResinfo(res.data);             
            setResinfo(res.data[0]);       
        })
        .catch((error) => {
            console.log(error);
        })
        //console.log("resinfo---new"+resinfo)

  }
 
  const addRow = () => {
    console.log("add row");     
    setShow(!show);      
    console.log("show--"+show)     
  } 

  //save the data
  const addData = async(e)=>{
        
    e.preventDefault();
   
    let name = inputs.name
    let description = inputs.description
    let department_id = dept
    let term_id = termid

    let payload = { name,description,department_id,term_id }
    console.log("datainfo courses--"+payload)
    // e.preventDefault()
    // const newUser = {name,email,password,usertype}
    // console.log(newUser)
    // const resdata = await axios.post(base_url+'/register', newUser)
    // console.log(resdata.data)   
    // if(resdata.data){
    //     navigate('/signin')
    //     setMessage("Saved successfully")
    // }else{
    //   setMessage("Not Saved successfully")
    // }
    console.log("token courses--"+userData.token)
    await axios
      .post(base_url+"/courses/saveData", payload,{
        headers: {'Content-Type': 'application/json',
                   'Authorization': 'Bearer '+userData.token
                 }
      }) 
      .then((res) => {
        handleOff()
        getData()
      })
      .catch((err) => {
        console.log(err);
      });
  }

  const columns = useMemo(
    () => [
      {
        name: 'Name',
        selector: row => row.name,
        sortable: true,
        grow: 1,
       },
      {
        name: 'description',
        selector: row => row.description,
        sortable: true,
        grow: 1,
       },       
      // {
      //   name: 'term_id',
      //   selector: row => row.term_id,
      //   sortable: true,
      //   grow: 1,
      //  },           
      {
        name:"Action",
        cell: (row) => <div className="btn-group" role="group" aria-label="Basic example">
          
          {/* <a className='btn btn-primary' href={`${base_url}/api/csv/${row.id}`} target='_blank'>
              View
            </a>          */}
            <button 
              type="button" 
              id={row.id}             
              onClick={(e)=>{             
                viewRow(e)
            }}
          className="btn btn-primary">View</button> &nbsp;&nbsp;
      </div>,
        ignoreRowClick: true,
        allowOverflow: true,
        selector: false
      },
    ],[],
    );

// get all the data information
const getData = async()=>{
    
    return await axios
        .get(base_url+"/courses/getAllData",{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        })        
        .then(res => {         
          setRes(res.data);
          setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })
  }

  let showTextbox = ()=>{    
    setIsActive(true)
  }
   
  // const viewRow = (e) => {
   
  //   const departmentid = e.target.id  
  //   console.log("departmentid--"+departmentid)  
  //   setModal(!modal);
  //   setDepartmentinfo(departmentid)
  //   getDataInfo(departmentid)    
    
  // }
  // get all the data information
  const getDataTerm = async()=>{
    
    return await axios
        .get(base_url+"/term/getAllData",{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        })        
        .then(res => {         
          setResterm(res.data);       
        })
        .catch((error) => {
          console.log(error);
        })
  }


  // get all the data information
const getDataDepartment = async()=>{
    
    return await axios
        .get(base_url+"/department/getAllData",{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        })        
        .then(res => {         
          setResdept(res.data);
          //setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })
  }

  let onChangeDepartment = ()=>{
    // alert("hhhhh")
    console.log(resdept)
  }


  useEffect(() => {
      getData(); 
      getDataTerm(); 
      getDataDepartment()  
  }, []);

  return (
    <div className="stationpage">
      <p>
        <button 
              type="button" 
              id="addrec"            
              onClick={(e)=>{             
                 addRow()                
              }}
            className="btn btn-success float-end addbtn">Add Data</button> 
      </p>
        <DataTable
            title="Courses Info"
             data={res}            
             columns={columns}             
             theme="solarized"
             selectableRows
             pagination
             paginationServer
             paginationTotalRows={totalRows}
             onSelectedRowsChange={handleChange}             
          
         />
             

       {/* Department data add pop up */}
       <Modal isOpen={show} toggleadd={addRow} {...args}>        
          <ModalHeader toggle={handleOff}>Add Course</ModalHeader>
          <ModalBody>          
          <div className="sinfo">
              <Form classNae="form" onSubmit={addData}>
                  <FormGroup> 
                    <select
                       id="termid"
                       name="termid"
                       className='form-control'
                       value={termid}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setTermid(e.target.value);
                       }}
                      >
                        <option value="0">Select Term</option>
                         {resterm.map(terminfo => {
                              return ( 
                                <option value={terminfo.id}>{terminfo.name}</option>
                              )
                           })
                          }                       
                      
                      </select> 
                  </FormGroup>
                <FormGroup> 
                    <select
                       id="departmentid"
                       name="departmentid"
                       className='form-control'
                       value={dept}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setDept(e.target.value);
                       }}
                      >
                        <option value="0">Select Department</option>
                         {resdept.map(deptinfo => {
                              return ( 
                                <option value={deptinfo.id}>{deptinfo.name}</option>
                              )
                           })
                          }                       
                      
                      </select> 
                  </FormGroup>
                  <FormGroup>                    
                    <Input
                      type="text"
                      name="name"
                      id="name"
                      placeholder="Name"
                      value={inputs.name}
                      onChange={dataChange}
                    />
                  </FormGroup>
                  <FormGroup>                    
                    <Input
                      type="text"
                      name="description"
                      id="description"
                      placeholder="Description"
                      value={inputs.description}
                      onChange={dataChange}
                    />
                  </FormGroup>                       
                    
                  {/* <Form.Group>
                    <Form.Label>Select Norm Type</Form.Label>
                    <Form.Control
                        as="select"
                        value={dept}
                        onChange={e => {
                            console.log("e.target.value", e.target.value);
                            setDept(e.target.value);
                        }}
                        >
                    <option value="1">Dictamen</option>
                    <option value="2">Constancia</option>
                    <option value="3">Complemento</option>
                    </Form.Control>
                </Form.Group>     */}
                  
                <Button>Submit</Button>
              </Form>
            </div>
          </ModalBody>
          <ModalFooter>           
            <Button color="secondary" onClick={handleOff}>
              Cancel
            </Button>
          </ModalFooter>
       </Modal>

       {/* Department data view pop up */}
       <Modal isOpen={modal} toggle={viewRow} {...args}>        
          <ModalHeader toggle={handleClose}>Courses View</ModalHeader>
          <ModalBody>
          <div className="sinfo">           
            <ListGroup>
              {resinfo.name &&
                <ListGroupItem active>
                  <ListGroupItemHeading className="viewsubhead">Course Name</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.name} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.description &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Course Description</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.description}
                  </ListGroupItemText>                  
                </ListGroupItem>
              } 
              {/* {resinfo.term_id &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Term id</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.term_id}
                  </ListGroupItemText>                  
                </ListGroupItem>
              }               */}
               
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

export default AdminCourses