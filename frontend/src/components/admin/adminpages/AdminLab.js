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


function AdminLab(args) {

  const [selectedRows, setSelectedRows] = useState([]);
  const [res, setRes] = useState([]);  

  const [reslabtype, setReslabtype] = useState([]);
  const [resbuilding, setResbuilding] = useState([]);

  const [resinfo, setResinfo] = useState([]);
  const [datainfo, setDatainfo] = useState(""); 
  const [labtypeid, setLabtypeid] = useState(""); 
  const [buildingid, setBuildingid] = useState(""); 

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
    
    labtype_id:"",
    building_id:"",
    roomnumber:"" ,
    capacity:"",
    description:"",    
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
    let labid = dataid
    let payload = { labid }  
    //console.log("payload---"+payload)
    await axios        
        .post(base_url+"/lab/getData", payload,{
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
   
    let labtype_id = labtypeid
    let building_id = buildingid
    let roomnumber = inputs.roomnumber
    let capacity = inputs.capacity
    let description = inputs.description
    // let department_id = dept

    let payload = { 
        labtype_id,
        building_id,
        roomnumber,
        capacity,
        description
     }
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
      .post(base_url+"/lab/saveData", payload,{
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
        name: 'Labtypeid',
        selector: row => row.labtype_id,
        sortable: true,
        grow: 1,
       },
       {
        name: 'Buildingid',
        selector: row => row.building_id,
        sortable: true,
        grow: 1,
       },
       {
        name: 'roomnumber',
        selector: row => row.roomnumber,
        sortable: true,
        grow: 1,
       },
       {
        name: 'capacity',
        selector: row => row.capacity,
        sortable: true,
        grow: 1,
       },
      {
        name: 'description',
        selector: row => row.description,
        sortable: true,
        grow: 1,
       },           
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
        .get(base_url+"/lab/getAllData",{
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
const getDataLabtype = async()=>{
    
    return await axios
        .get(base_url+"/labtypes/getAllData",{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        })        
        .then(res => {         
          setReslabtype(res.data);
          //setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })
  }

   // get all the data information
const getDataBuilding = async()=>{
    
    return await axios
        .get(base_url+"/buildinginfos/getAllData",{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        })        
        .then(res => {         
          setResbuilding(res.data);
          //setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })
  }


  let onChangeLabtype = ()=>{
    // alert("hhhhh")
    console.log(reslabtype)
  }


  useEffect(() => {
      getData();  
      getDataLabtype() 
      getDataBuilding()  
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
            title="Lab Info"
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
          <ModalHeader toggle={handleOff}>Add Lab</ModalHeader>
          <ModalBody>          
          <div className="sinfo">
              <Form className="form" onSubmit={addData}>
                <FormGroup> 
                    <select
                       id="labtypeid"
                       name="labtypeid"
                       className='form-control'
                       value={labtypeid}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setLabtypeid(e.target.value);
                       }}
                      >
                        <option value="0">Select Labtype</option>
                         {reslabtype.map(labtypeinfo => {
                              return ( 
                                <option value={labtypeinfo.id}>{labtypeinfo.lab_type}</option>
                              )
                           })
                          }                       
                      
                      </select> 
                  </FormGroup>
                  <FormGroup> 
                    <select
                       id="buildingid"
                       name="buildingid"
                       className='form-control'
                       value={buildingid}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setBuildingid(e.target.value);
                       }}
                      >
                        <option value="0">Select Building</option>
                         {resbuilding.map(buildinginfo => {
                              return ( 
                                <option value={buildinginfo.id}>{buildinginfo.name}</option>
                              )
                           })
                          }                       
                      
                      </select> 
                  </FormGroup>
                  <FormGroup>                    
                    <Input
                      type="text"
                      name="roomnumber"
                      id="roomnumber"
                      placeholder="Roomnumber"
                      value={inputs.roomnumber}
                      onChange={dataChange}
                    />
                  </FormGroup>
                  <FormGroup>                    
                    <Input
                      type="text"
                      name="capacity"
                      id="capacity"
                      placeholder="Capacity"
                      value={inputs.capacity}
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
          <ModalHeader toggle={handleClose}>Lab View</ModalHeader>
          <ModalBody>
          <div className="sinfo">           
            <ListGroup>
            {resinfo.labtype_id &&
                <ListGroupItem active>
                  <ListGroupItemHeading className="viewsubhead">Labtype Id</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.labtype_id} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.building_id &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Building Id</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.building_id} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.roomnumber &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Room Number</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.roomnumber} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.capacity &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Capacity</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.capacity} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.description &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Lab Description</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.description}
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

export default AdminLab