import React,{ useState, useMemo, useEffect, useContext } from 'react';
import { useNavigate,Link } from "react-router-dom"
import DataTable , { createTheme } from 'react-data-table-component';

import 'bootstrap/dist/css/bootstrap.min.css';
import './adminpages.css'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import { Collapse, CardBody, Card } from 'reactstrap';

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


function AdminLabschedule(args) {

  const [selectedRows, setSelectedRows] = useState([]);
  const [res, setRes] = useState([]); 
  const [resdata, setResdata] = useState([]);  

  const [rescourse, setRescourse] = useState([]);
  const [reslab, setReslab] = useState([]);
  const [resfaculty, setResfaculty] = useState([]);
  const [resterm, setResterm] = useState([]);
  const [resdept, setResdept] = useState([]);
  

  const [resinfo, setResinfo] = useState([]);
  const [rescoursebydept, setRescoursebydept] = useState([]);

  const [displaydata, setDisplaydata] = useState([]);
  const [querydata, setQuerydata] = useState([]);
  const [reslabroomnumber, setReslabroomnumber] = useState([]);
  
  const [datainfo, setDatainfo] = useState(""); 
  const [courseid, setCourseid] = useState(""); 
  const [labid, setLabid] = useState(""); 
  const [facultyid, setFacultyid] = useState(""); 
  const [termid, setTermid] = useState(""); 
  const [dayname, setDayname] = useState("");

  const [deptid, setDeptid] = useState("")
  const [searchfacultyid, setSearchfacultyid] = useState("");
  const [searchlabroomnumber, setSearchlabroomnumber] = useState("");
  const [searchtermid, setSearchtermid] = useState("");
   
    
  //const [viewlabscheduleid, setViewlabscheduleid] = useState("")

  const [stime, setStime] = useState("");
  const [etime, setEtime] = useState("");

  const base_url = Common.baseUrl

  const [modal, setModal] = useState(false);

  const toggle = () => setModal(!modal);
  const handleClose = () => setModal(false);

  const [show, setShow] = useState(false);
  const toggleadd = () => setShow(!show);
  const handleOff = () => setShow(false);
  const handleOn = () => setShow(true);

  const [isActive, setIsActive] = useState(false);

  //search
  const [collapse, setCollapse] = useState(false);  
  const togglesearch = () => setCollapse(!collapse);
  const [collapseadv, setCollapseadv] = useState(false);  
  const togglesearchadv = () => setCollapseadv(!collapseadv);

  const [elementVisible, setElementVisible] = useState(false);

  //const [name, setName] = useState("");
  //const [description, setDescription] = useState("");
  
  const [totalRows, setTotalRows] = useState(0);
  
  //csv file information
  const [inputs, setInputs] = useState({
    
    // course_id:1,
    // lab_id:"1",
    // faculty_id:"1" ,
    // term_id:"1",
    // day_name:"",
    // description:"", 

    course_id:"",
    lab_id:"",
    faculty_id:"",
    term_id:"",
    day_name:"",
    description:"", 
    starttime:"",
    endtime:""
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
    //alert(dataid)
    //alert("viewlabscheduleid--"+viewlabscheduleid)
    setModal(!modal);
    setDatainfo(dataid)
    getDataInfo(dataid)     
    
  }
  //Get labschedule data
  const getDataInfo = async(dataid)=>{
    //alert(dataid)
    let labscheduleid = dataid
    let payload = { labscheduleid }     
    await axios        
        .post(base_url+"/labschedule/getData", payload,{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        }) 
        .then(res => {
            console.log("response dataaaaa info--"+res.data)            
            //setResinfo(res.data);             
             setResinfo(res.data[0]); 
            console.log("response dataaaaa info arr--"+res.data[0])                  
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
   
    let course_id = courseid
    let lab_id = labid
    let faculty_id = facultyid
    let term_id = termid
    // let day_name = inputs.day_name
    let day_name = dayname
    let description = inputs.description
    // let department_id = dept 
    // let status=1 
    let starttime = stime 
    let endtime = etime 

    let payload = { 
        course_id,
        lab_id,
        faculty_id,
        term_id,
        day_name,
        description,
        starttime,
        endtime        
     }
    console.log("datainfo labschedule--"+payload)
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
      .post(base_url+"/labschedule/saveData", payload,{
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
        //name: 'CourseId',
        // selector: row => row.course_id,
        name: 'CourseName',
        // selector: row => row.course_name,
        selector: row => row.course_name,
        sortable: true,
        grow: 1,
       },
       {
        name: 'LabRoom',
        selector: row => row.lab_roomnumber,
        sortable: true,
        grow: 1,
       },
       {
        name: 'Faculty',
        selector: row => row.faculty_name,
        sortable: true,
        grow: 1,
       },
       {
        name: 'Term',
        selector: row => row.term_name,
        sortable: true,
        grow: 1,
       },       
       {
        name: 'Day',
        selector: row => row.day_name,
        sortable: true,
        grow: 1,
       },
       {
        name: 'Starttime',
        selector: row => row.starttime,
        sortable: true,
        grow: 1,
       },
       {
        name: 'Endtime',
        selector: row => row.endtime,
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
                //setViewlabscheduleid(row.id)            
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


  const columns_course= useMemo(
    () => [
      {
        //name: 'CourseId',
        // selector: row => row.course_id,
        name: 'CourseName',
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
                viewSearchRow(e)
            }}
          className="btn btn-primary">View LabSchedule</button> &nbsp;&nbsp;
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
        // .get(base_url+"/labschedule/getAllData",{
          .get(base_url+"/labschedule/getAllDataNew",{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        })        
        .then(res => {  
          console.log("response data---"+res.data)       
          //setRes(res.data);
          //---------------
          // console.log("response data---"+res.data)
          // let resnew = []
          // let data1 = res.data
          // let coursename = ""
          // let labroomnumber = ""
          // let facultyname = ""
          // let termname = ""
          // data1.map(rowdata => {
          //   rescourse.map(course=>{
          //     if (course.id == rowdata.course_id){               
          //       coursename = course.name
          //     }
          //   })
          //   reslab.map(lab=>{
          //     if (lab.id == rowdata.lab_id){               
          //       labroomnumber = lab.roomnumber
          //     }
          //   })
          //   resfaculty.map(faculty=>{
          //     if (faculty.id == rowdata.faculty_id){               
          //       facultyname = faculty.name
          //     }
          //   })
          //   resterm.map(term=>{
          //     if (term.id == rowdata.term_id){               
          //       termname = term.name
          //     }
          //   })

          //   resnew.push({
          //     'id':rowdata.id,
          //     'course_name':coursename,
          //     'lab_roomnumber':labroomnumber,
          //     'faculty_name':facultyname,
          //     'term_name':termname,
          //     'day_name':rowdata.day_name,
          //     'description':rowdata.description,
          //     'starttime':rowdata.starttime,
          //     'endtime':rowdata.endtime
          //   })
          // })          
          // //setRes(res.data);
          // //setRes(resnew)
          // setResdata(resnew)
          // console.log("response data new---"+resnew)
          // resnew.map(r=>{
          //   console.log("----resnew---"+r.id,r.course_name)
          // })
          setQuerydata(res.data)
          setDisplaydata(res.data)
          console.log("rescoursevvvvvfff--"+rescourse)
          //displaySearchData(res.data);
          //--------------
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
  const getDataCourse = async()=>{
    
    return await axios
        .get(base_url+"/courses/getAllData",{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        })        
        .then(res => {         
          setRescourse(res.data);
          //setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })      
  }

   // get all the data information
  const getDataLab = async()=>{
    
    return await axios
        .get(base_url+"/lab/getAllData",{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        })        
        .then(res => {         
          setReslab(res.data);
          //setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })
  }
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
          //setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })
  }


  // get all the data information
  const getDataLabRoomnumber = async()=>{
    
    return await axios
        .get(base_url+"/lab/getAllRoomnumber",{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        })        
        .then(res => {  
          console.log("All Room number --"+res.data)       
          setReslabroomnumber(res.data);
          //setTotalRows(res.data.total);
        })
        .catch((error) => {
          console.log(error);
        })
  }

 // get all the data information
 const getDataFaculty = async()=>{
    
  return await axios
      // .get(base_url+"/users/getAllData",{
      .get(base_url+"/users/getAllFaculty",{
        headers: {'Content-Type': 'application/json',
                   'Authorization': 'Bearer '+userData.token
                 }
      })        
      .then(res => { 
        console.log("faculty list--"+res.data)        
        setResfaculty(res.data);
        //setTotalRows(res.data.total);
      })
      .catch((error) => {
        console.log(error);
      })
}

// get all the data information
const getDataDept = async()=>{
    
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

  let onChangeCourse = ()=>{
    // alert("hhhhh")
    console.log(rescourse)
  }

  const searchCourseData = async(e)=>{
      e.preventDefault();    
      // let deptid = deptid 
      // console.log("search course dept")  
      // console.log(deptid) 
      let slink = ""
      // let payload = {}
      let combinedurl = "" 
      
      console.log("deptid---"+deptid)
      console.log("searchfacultyid---"+searchfacultyid)

      if(deptid) {
        // let payload = { 
        //   deptid                         
        // }
        slink = "/labschedule/getCourseByDept"
      }
      
      if(deptid && searchfacultyid) {
        
        slink = "/labschedule/getCourseByDeptFaculty"
      }
      // console.log("payload--"+payload)
      console.log("slink---"+slink)

      combinedurl = base_url+slink
      console.log("combinedurl---"+combinedurl)
      
      let payload = { 
        deptid,
        searchfacultyid                 
      }
      //  let payload1 = { 
      //   deptid,
                        
      // }

      // console.log("datainfo labschedule--"+payload)      
      console.log("token courses--"+userData.token)

      await axios
        // .post(base_url+"/labschedule/getCourseByDept", payload1,{
        //   headers: {'Content-Type': 'application/json',
        //             'Authorization': 'Bearer '+userData.token
        //           }
        // }) 
        // .post(base_url+"/labschedule/getCourseByDeptFaculty", payload,{
        //   headers: {'Content-Type': 'application/json',
        //             'Authorization': 'Bearer '+userData.token
        //           }
        // }) 
        .post(combinedurl, payload,{
          headers: {'Content-Type': 'application/json',
                    'Authorization': 'Bearer '+userData.token
                  }
        })
        .then((res) => {
          handleOff()
          // getCourseByDept()
          setRescoursebydept(res.data)
        })
        .catch((err) => {
          console.log(err);
        }); 

      console.log("courseby department --"+rescoursebydept)
  }

  //search by course id
  const viewSearchRow = (e) => {    
    const dataid = e.target.id    
    setDatainfo(dataid)
    getLabschedulebyCourse(dataid)    
  }


  const getLabschedulebyCourse = async(dataid)=>{
    let courseid = dataid
    let payload = { courseid }  
    //console.log("payload---"+payload)
    await axios        
        .post(base_url+"/labschedule/getLabschedulebyCourse", payload,{
          headers: {'Content-Type': 'application/json',
                     'Authorization': 'Bearer '+userData.token
                   }
        }) 
        .then(res => {
            console.log("labschedule by course id--"+res.data)            
            // setResinfo(res.data);
            //console.log(res.data[0])            
            //setResinfo(res.data[0]); 
            // setResdata(res.data[0]); 
            setQuerydata(res.data)
            setDisplaydata(res.data)
            console.log("rescoursevvvvv--"+rescourse)
            //displaySearchData(res.data);
            //---------------
            // console.log("response data---"+res.data)
            // let resnew = []
            // let data1 = res.data
            // let coursename = ""
            // let labroomnumber = ""
            // let facultyname = ""
            // let termname = ""
            // data1.map(rowdata => {
            //   rescourse.map(course=>{
            //     if (course.id == rowdata.course_id){               
            //       coursename = course.name
            //     }
            //   })
            //   reslab.map(lab=>{
            //     if (lab.id == rowdata.lab_id){               
            //       labroomnumber = lab.roomnumber
            //     }
            //   })
            //   resfaculty.map(faculty=>{
            //     if (faculty.id == rowdata.faculty_id){               
            //       facultyname = faculty.name
            //     }
            //   })
            //   resterm.map(term=>{
            //     if (term.id == rowdata.term_id){               
            //       termname = term.name
            //     }
            //   })

            //   resnew.push({
            //     'id':rowdata.id,
            //     'course_name':coursename,
            //     'lab_roomnumber':labroomnumber,
            //     'faculty_name':facultyname,
            //     'term_name':termname,
            //     'day_name':rowdata.day_name,
            //     'description':rowdata.description,
            //     'starttime':rowdata.starttime,
            //     'endtime':rowdata.endtime
            //   })
            // })          
            // //setRes(res.data);
            // //setRes(resnew)
            // setResdata(resnew)
            // console.log("response data new search---"+resnew)
            // // resnew.map(r=>{
            // //   console.log("----resnew---"+r.id,r.course_name)
            // // })
            // //--------------
            

        })
        .catch((error) => {
            console.log(error);
        })
        //console.log("resinfo---new"+resinfo)

  }

  // console.log("-----rrrrr---"+rescourse)

  // const displaySearchData = async(datarec)=>{
  //   console.log("displaySearchData---"+datarec)
  //   // console.log("displaySearchData--rescourse1-"+rescourse1)
  //   datarec.map(r1=>{
  //     console.log("----resnew datarec---"+r1.id,r1.course_id)
  //   })
  //       let resnew = []
  //       let data1 = datarec
  //       console.log("datarec---"+datarec)
  //       console.log("displaydata---"+displaydata)
  //       // let data1 = displaydata
  //       let coursename = ""
  //       let labroomnumber = ""
  //       let facultyname = ""
  //       let termname = ""
  //       data1.map(rowdata => {
  //         console.log("rescourse---"+rescourse)
  //         rescourse.map(course=>{
  //           // alert("course.id--"+course.id)
  //           // alert("rowdata.course_id--"+rowdata.course_id)
  //           if (course.id === rowdata.course_id){               
  //             coursename = course.name
  //             // coursename.push({"cname":course.name})
  //             // alert(course.name)
  //           }
  //           console.log("course.name---"+course.name)
  //         })
  //         reslab.map(lab=>{
  //           if (lab.id === rowdata.lab_id){               
  //             labroomnumber = lab.roomnumber
  //           }
  //         })
  //         resfaculty.map(faculty=>{
  //           if (faculty.id === rowdata.faculty_id){               
  //             facultyname = faculty.name
  //           }
  //         })
  //         resterm.map(term=>{
  //           if (term.id === rowdata.term_id){               
  //             termname = term.name
  //           }
  //         })

  //         console.log("coursename--"+coursename)
  //         resnew.push({
  //           'id':rowdata.id,
  //           'course_name':coursename,
  //           // 'course_name':"hhhh",
  //           'lab_roomnumber':labroomnumber,
  //           'faculty_name':facultyname,
  //           'term_name':termname,
  //           'day_name':rowdata.day_name,
  //           'description':rowdata.description,
  //           'starttime':rowdata.starttime,
  //           'endtime':rowdata.endtime
  //         })
  //       })          
  //       //setRes(res.data);
  //       //setRes(resnew)
  //       setResdata(resnew)
  //       console.log("response data new search---"+resnew)
  //       resnew.map(r=>{
  //         console.log("----resnew---"+r.id,r.course_name)
  //       })
  //       //--------------
  // }

  // const showSearch = ()=>{
    
  //   var div = document.getElementById('searchbox');
  //   if (div.style.display !== 'none') {
  //       div.style.display = 'none';
  //   }
  //   else {
  //       div.style.display = 'block';
  //   }
  // }

  useEffect(() => {        
      getDataCourse() 
      getDataLab() 
      getDataFaculty() 
      getDataTerm()
      //search section
      getDataDept()
      getData();

      getDataLabRoomnumber();
      // viewSearchRow()
      // displaySearchData(displaydata)
    }, []);
  // }, [""]);

  return (
    <div className="stationpage">
      { userData.usertype == '1' &&   
        <p>
          <button 
                type="button" 
                id="addrec"            
                onClick={(e)=>{             
                  addRow()                
                }}
              className="btn btn-success float-end addbtn">Add Data</button> 
        </p>
      }

      <div className="searchsection">
        <Container>        
          <Row className="searchwidth">
            <div className='colleft'>
              <Button color="primary" onClick={togglesearch} style={{ marginBottom: '1rem' }}>
                Search
              </Button>
            </div>
            <div className='colright'>
              <Button 
                color="primary"
                onClick={() => setElementVisible(!elementVisible)}
                >
                Advanced Search
              </Button>
            </div>          
          </Row>
      </Container>        
          
          <Collapse
            isOpen={collapse}        
          >
            <Card>
              
              <div class="searchcontainer">
                <div class="itemleft">
                    <div class="overflow-auto p-3 bg-light searcharea">
                      <Form className="form" onSubmit={searchCourseData}>
                        <FormGroup> 
                            <select
                                id="deptid"
                                name="deptid"
                                className='form-control'
                                value={deptid}
                                onChange={e => {
                                console.log("e.target.value", e.target.value);
                                setDeptid(e.target.value);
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
                          {elementVisible ? (
                            <>
                            <FormGroup> 
                              <select
                                id="searchfacultyid"
                                name="searchfacultyid"
                                className='form-control'
                                value={searchfacultyid}
                                onChange={e => {
                                  console.log("e.target.value", e.target.value);
                                  setSearchfacultyid(e.target.value);
                                }}
                                >
                                  <option value="0">Select Faculty</option>
                                  {resfaculty.map(finfo => {
                                        return ( 
                                          <option value={finfo.id}>{finfo.name}</option>
                                        )
                                    })
                                    }                       
                                
                                </select> 
                            </FormGroup>

                            <FormGroup> 
                              <select
                                id="searchlabroomnumber"
                                name="searchlabroomnumber"
                                className='form-control'
                                value={searchlabroomnumber}
                                onChange={e => {
                                  console.log("e.target.value", e.target.value);
                                  setSearchlabroomnumber(e.target.value);
                                }}
                                >
                                  <option value="0">Select Room Number</option>
                                  {reslabroomnumber.map(rinfo => {
                                        return ( 
                                          <option value={rinfo.id}>{rinfo.roomnumber}</option>
                                        )
                                    })
                                    }                       
                                
                                </select> 
                            </FormGroup>

                            <FormGroup> 
                              <select
                                id="searchtermid"
                                name="searchtermid"
                                className='form-control'
                                value={searchtermid}
                                onChange={e => {
                                  console.log("e.target.value", e.target.value);
                                  setSearchtermid(e.target.value);
                                }}
                                >
                                  <option value="0">Select Term</option>
                                  {resterm.map(tinfo => {
                                        return ( 
                                          <option value={tinfo.id}>{tinfo.name}</option>
                                        )
                                    })
                                    }                       
                                
                                </select> 
                            </FormGroup>

                          </>
                          ) : null}
                          <Button>Submit</Button>
                      </Form>
                    
                  </div>
                </div>
                <div class="itemright">
                  
                <DataTable
                    title="Course Info"
                    //data={res}            
                    //data = {resnew}
                    data={rescoursebydept}  
                    columns={columns_course}             
                    theme="solarized"
                    selectableRows
                    //  pagination
                    //  paginationServer
                    //  paginationTotalRows={totalRows}
                    //  onSelectedRowsChange={handleChange}             
                  
                />          
                </div>        
              </div>
            </Card>
          </Collapse>


          {/* <Collapse
            isOpen={collapseadv}        
          >
            <Card>
              hhhhh
            </Card>
          </Collapse> */}

      </div>
      
      {/* <div class="searchcontainer">
        <div class="itemleft">
            <div class="overflow-auto p-3 bg-light searcharea">
              <Form className="form" onSubmit={searchCourseData}>
                <FormGroup> 
                    <select
                        id="deptid"
                        name="deptid"
                        className='form-control'
                        value={deptid}
                        onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setDeptid(e.target.value);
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
                    <select
                       id="searchfacultyid"
                       name="searchfacultyid"
                       className='form-control'
                       value={searchfacultyid}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setSearchfacultyid(e.target.value);
                       }}
                      >
                        <option value="0">Select Faculty</option>
                         {resfaculty.map(finfo => {
                              return ( 
                                <option value={finfo.id}>{finfo.name}</option>
                              )
                           })
                          }                       
                      
                      </select> 
                  </FormGroup>
                  <Button>Submit</Button>
              </Form>
            
          </div>
        </div>
        <div class="itemright">
          
        <DataTable
            title="Course Info"
             //data={res}            
             //data = {resnew}
             data={rescoursebydept}  
             columns={columns_course}             
             theme="solarized"
             selectableRows
            //  pagination
            //  paginationServer
            //  paginationTotalRows={totalRows}
            //  onSelectedRowsChange={handleChange}             
          
         />          
        </div>        
      </div> */}

        <DataTable
            title="Lab Schedule Info"
             //data={res}            
             //data = {resnew}
            //  data={resdata} 
             data={querydata}  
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
          <ModalHeader toggle={handleOff}>Add LabSchedule</ModalHeader>
          <ModalBody>          
          <div className="sinfo">
              <Form className="form" onSubmit={addData}>
                <FormGroup> 
                    <select
                       id="courseid"
                       name="courseid"
                       className='form-control'
                       value={courseid}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setCourseid(e.target.value);
                       }}
                      >
                        <option value="0">Select Course</option>
                         {rescourse.map(courseinfo => {
                              return ( 
                                <option value={courseinfo.id}>{courseinfo.name}</option>
                              )
                           })
                          }                       
                      
                      </select> 
                  </FormGroup>
                  <FormGroup> 
                    <select
                       id="labid"
                       name="labid"
                       className='form-control'
                       value={labid}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setLabid(e.target.value);
                       }}
                      >
                        <option value="0">Select Lab</option>
                         {reslab.map(labinfo => {
                              return ( 
                                <option value={labinfo.id}>{labinfo.roomnumber}</option>
                              )
                           })
                          }                       
                      
                      </select> 
                  </FormGroup>

                  <FormGroup> 
                    <select
                       id="facultyid"
                       name="facultyid"
                       className='form-control'
                       value={facultyid}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setFacultyid(e.target.value);
                       }}
                      >
                        <option value="0">Select Faculty</option>
                         {resfaculty.map(facultyinfo => {
                              return ( 
                                <option value={facultyinfo.id}>{facultyinfo.name}</option>
                              )
                           })
                          }                       
                      
                      </select> 
                  </FormGroup>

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
                       id="day_name"
                       name="day_name"
                       className='form-control'
                       value={dayname}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setDayname(e.target.value);
                       }}
                      >
                        {/* <option value="0">Select Day</option> */}
                         {/* {rescourse.map(courseinfo => {
                              return ( 
                                <option value={courseinfo.id}>{courseinfo.name}</option>
                              )
                           })
                          }                        */}
                          <option value="Monday">Monday</option>
                          <option value="Tuesday">Tuesday</option>
                          <option value="Wednesday">Wednesday</option>
                          <option value="Thursday">Thursday</option>
                          <option value="Friday">Friday</option>                         
                      
                      </select> 
                  </FormGroup>

                  <FormGroup> 
                    <select
                       id="stime"
                       name="stime"
                       className='form-control'
                       value={stime}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setStime(e.target.value);
                       }}
                      >
                        <option value="">Start Time</option>
                        <option value="12:00 AM">12:00 AM</option>
                        <option value="12:00 AM">12:00 AM</option>
                        <option value="1:00 AM">1:00 AM</option>
                        <option value="1:30 AM">1:30 AM</option>
                        <option value="2:00 AM">2:00 AM</option>                 
                      
                      </select> 
                  </FormGroup>
                  <FormGroup> 
                    <select
                       id="etime"
                       name="etime"
                       className='form-control'
                       value={etime}
                       onChange={e => {
                        console.log("e.target.value", e.target.value);
                        setEtime(e.target.value);
                       }}
                      >
                        <option value="">End Time</option>
                        <option value="12:00 AM">12:00 AM</option>
                        <option value="12:00 AM">12:00 AM</option>
                        <option value="1:00 AM">1:00 AM</option>
                        <option value="1:30 AM">1:30 AM</option>
                        <option value="2:00 AM">2:00 AM</option>                 
                      
                      </select> 
                  </FormGroup>
                  {/* <FormGroup>                    
                    <Input
                      type="text"
                      name="day_name"
                      id="day_name"
                      placeholder="Day"
                      value={inputs.day_name}
                      onChange={dataChange}
                    />
                  </FormGroup>                   */}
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
          <ModalHeader toggle={handleClose}>Lab Schedule View</ModalHeader>
          <ModalBody>
          <div className="sinfo">              
            <ListGroup>
            {resinfo.course_name &&
                <ListGroupItem active>
                  <ListGroupItemHeading className="viewsubhead">Course</ListGroupItemHeading>
                  <ListGroupItemText>                 
                  {resinfo.course_name} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.lab_roomnumber &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Lab</ListGroupItemHeading>
                  <ListGroupItemText>
                  
                  {resinfo.lab_roomnumber} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.faculty_name &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Faculty</ListGroupItemHeading>
                  <ListGroupItemText>
                 
                  {resinfo.faculty_name} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.term_name &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Term </ListGroupItemHeading>
                  <ListGroupItemText>                  
                  {resinfo.term_name} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.day_name &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Day</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.day_name} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {/* {resinfo.starttime &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">Start time</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.starttime} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              }
              {resinfo.endtime &&
                <ListGroupItem>
                  <ListGroupItemHeading className="viewsubhead">End time</ListGroupItemHeading>
                  <ListGroupItemText>
                  {resinfo.endtime} 
                  </ListGroupItemText>                    
                </ListGroupItem>
              } */}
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

export default AdminLabschedule