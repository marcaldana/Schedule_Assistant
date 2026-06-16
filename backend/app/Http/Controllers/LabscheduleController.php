<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorelabscheduleRequest;
use App\Http\Requests\UpdatelabscheduleRequest;
use App\Models\labschedule;
use App\Models\courses;
use App\Models\lab;
use App\Models\User;
use App\Models\term;
use App\Models\department;

class LabscheduleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorelabscheduleRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(labschedule $labschedule)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(labschedule $labschedule)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatelabscheduleRequest $request, labschedule $labschedule)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(labschedule $labschedule)
    {
        //
    }

    public function getAllData()
    {
      $labschedule = labschedule::all();
      return response()->json($labschedule);     
    }
    public function getAllDataNew()
    {
      // $labschedule = labschedule::all();

      // $labschedule = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
      //             ->where('courses.department_id', $deptid)
      //             ->where('labschedules.faculty_id',$facultyid)
      //             ->get(['courses.*', 'labschedules.course_id']);

      // select `users`.`name`, `terms`.`name` 
      // from `labschedules` inner join `courses` on `labschedules`.`course_id` = `courses`.`id` inner join `labs` on `labschedules`.`lab_id` = `labs`.`id` 
      // inner join `users` on `labschedules`.`faculty_id` = `users`.`id` 
      // inner join `terms` on `labschedules`.`term_id` = `terms`.`id`

      $labschedule = labschedule::join('courses', 'labschedules.course_id', '=', 'courses.id')
                  ->join('labs', 'labschedules.lab_id', '=', 'labs.id')
                  ->join('users', 'labschedules.faculty_id', '=', 'users.id')
                  ->join('terms', 'labschedules.term_id', '=', 'terms.id')
                  ->get(['courses.name as course_name' ,'labs.roomnumber as lab_roomnumber','users.name as faculty_name', 'terms.name as term_name','labschedules.day_name as day_name','labschedules.description as description','labschedules.id as id','labschedules.starttime as starttime','labschedules.endtime as endtime']);

      return response()->json($labschedule);     
    }
    /**
     * Store a newly created resource in storage.
     */
    public function saveData()
    {
        //
        $credentials = request(['course_id','lab_id','faculty_id','term_id','day_name','description','starttime','endtime']);
        $credentials['status'] = 1;        
        labschedule::create($credentials);
        return response()->json('Success');
    }
    

    public function getData()
    {
      $id = request(['labscheduleid']);
      
    // $labscheduleinfo = labschedule::where('id', $id)->get();

    $labscheduleinfo = labschedule::join('courses', 'labschedules.course_id', '=', 'courses.id')
                  ->join('labs', 'labschedules.lab_id', '=', 'labs.id')
                  ->join('users', 'labschedules.faculty_id', '=', 'users.id')
                  ->join('terms', 'labschedules.term_id', '=', 'terms.id')
                  ->where('labschedules.id', $id)
                  ->get(['courses.name as course_name' ,'labs.roomnumber as lab_roomnumber','users.name as faculty_name', 'terms.name as term_name','labschedules.day_name as day_name','labschedules.description as description','labschedules.id as id','labschedules.starttime as starttime','labschedules.endtime as endtime']);

      return response()->json($labscheduleinfo);      
    }

    public function getCourseByTerm()
    {
      $id = request(['searchtermid']);
    //   print_r($id);
    //   die;
      // $user = User::findOrFail($id);
      $courseinfo = courses::where('term_id', $id)->get();
      return response()->json($courseinfo);      
    } 

    public function getCourseByDept()
    {
      $id = request(['deptid']);
    //   print_r($id);
    //   die;
      // $user = User::findOrFail($id);
      $courseinfo = courses::where('department_id', $id)->get();
      return response()->json($courseinfo);      
    } 

    public function getCourseByDeptFaculty()
    {
      $deptid = request(['deptid']);
      $facultyid = request(['searchfacultyid']);
    //   print_r($id);
    //   die;
      // $user = User::findOrFail($id);

      //$courseinfo = courses::where('department_id', $id)->get();
      //$courseinfo = labschedule::where('department_id', $id)->get();

      
      // SELECT l.course_id,c.name
      // FROM courses c
      // JOIN labschedules l ON c.id=.l.course_id
      // WHERE c.department_id=1 and l.faculty_id=2

      $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
                  ->where('courses.department_id', $deptid)
                  ->where('labschedules.faculty_id',$facultyid)
                  ->get(['courses.*', 'labschedules.course_id']);

      return response()->json($courseinfo);      
    } 
    
    public function getCourseBySearchData()
    {
      $termid = request(['searchtermid']);
      $deptid = request(['deptid']);
      $facultyid = request(['searchfacultyid']);
      $labroomnumber = request(['searchlabroomnumber']);

      // if($termid && $deptid && $facultyid && $labroomnumber){
      //   $courseinfo = labschedule::join('courses', 'labschedules.course_id', '=', 'courses.id')
      //                   ->join('labs', 'labschedules.lab_id', '=', 'labs.id')
      //                   ->join('users', 'labschedules.faculty_id', '=', 'users.id')
      //                   ->join('terms', 'labschedules.term_id', '=', 'terms.id')
      //                   ->where('courses.term_id', $termid)
      //                   ->where('courses.department_id', $deptid)
      //                   ->where('labschedules.faculty_id',$facultyid)
      //                   ->where('labs.roomnumber',$labroomnumber)
      //                   ->get(['courses.*', 'labschedules.course_id']);
        
      // }

      // if($termid && $deptid && $facultyid){

      //   $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
      //             ->where('courses.term_id', $termid)
      //             ->where('courses.department_id', $deptid)
      //             ->where('labschedules.faculty_id',$facultyid)
      //             ->get(['courses.*', 'labschedules.course_id']);
      // }

      // if($termid && $deptid){
      //   // $courseinfo = courses::where([
      //   //     ['term_id',$termid],
      //   //     ['department_id',$deptid]
      //   // ])->get();
      //   $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
      //             ->where('courses.term_id', $termid)
      //             ->where('courses.department_id', $deptid)                  
      //             ->get(['courses.*', 'labschedules.course_id']);
      // }
      
      // if($termid  && $deptid){
      //     $courseinfo = courses::where([
      //           ['term_id',$termid],
      //           ['department_id',$deptid]
      //       ])->get();
      // }

      
      // if($deptid){
      //   $courseinfo = courses::where('department_id', $deptid)->get();
      // }

      if($termid){
        //$courseinfo = courses::where('term_id', $termid)->get();
          $courseinfo = courses::where([
            ['term_id',$termid]           
          ])->get();
      }

        
      // $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
      //                         ->join('labs', 'labschedules.lab_id', '=', 'labs.id')
      //                         ->join('users', 'labschedules.faculty_id', '=', 'users.id')
      //                         ->join('terms', 'labschedules.term_id', '=', 'terms.id')
      //                         ->where('courses.term_id', $termid)
      //                         ->orwhere('courses.department_id', $deptid) 
      //                         ->orwhere('labschedules.faculty_id',$facultyid)  
      //                         ->orwhere('labs.roomnumber',$labroomnumber)               
      //                         ->get(['courses.*', 'labschedules.course_id']);

      
      // if($facultyid){
      //   $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
      //             // ->where('courses.term_id', $termid)
      //             // ->where('courses.department_id', $deptid)
      //             ->where('labschedules.faculty_id',$facultyid)
      //             ->get(['courses.*', 'labschedules.course_id']);
      // }
      // if($labroomnumber){
      //   $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
      //             ->join('labs', 'labschedules.lab_id', '=', 'labs.id')
      //             // ->where('courses.term_id', $termid)
      //             // ->where('courses.department_id', $deptid)
      //             ->where('labs.roomnumber',$labroomnumber)
      //             ->get(['courses.*', 'labschedules.course_id']);
      // }

      //--------------------
        //$courseinfo =  "";

        // if($termid != "" && $deptid != "" && $facultyid != "" && $labroomnumber != ""){
        //     $courseinfo = labschedule::join('courses', 'labschedules.course_id', '=', 'courses.id')
        //                   ->join('labs', 'labschedules.lab_id', '=', 'labs.id')
        //                   ->join('users', 'labschedules.faculty_id', '=', 'users.id')
        //                   ->join('terms', 'labschedules.term_id', '=', 'terms.id')
        //                   ->where('courses.term_id', $termid)
        //                   ->where('courses.department_id', $deptid)
        //                   ->where('labschedules.faculty_id',$facultyid)
        //                   ->where('labs.roomnumber',$labroomnumber)
        //                   ->get(['courses.*', 'labschedules.course_id']);
          
        //   }else if($termid != "" && $deptid != "" && $facultyid != ""){

        //     $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
        //               ->where('courses.term_id', $termid)
        //               ->where('courses.department_id', $deptid)
        //               ->where('labschedules.faculty_id',$facultyid)
        //               ->get(['courses.*', 'labschedules.course_id']);
        //   }else if($termid != "" && $deptid != ""){
        //     // $courseinfo = courses::where([
        //     //     ['term_id',$termid],
        //     //     ['department_id',$deptid]
        //     // ])->get();
        //     $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
        //               ->where('courses.term_id', $termid)
        //               ->where('courses.department_id', $deptid)                  
        //               ->get(['courses.*', 'labschedules.course_id']);

        //   }else if($termid != ""){

        //     $courseinfo = courses::where('term_id', $termid)->get();

        //   }else if($deptid != ""){

        //     $courseinfo = courses::where('department_id', $deptid)->get();

        //   }else if($facultyid != ""){

        //     $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
        //               // ->where('courses.term_id', $termid)
        //               // ->where('courses.department_id', $deptid)
        //               ->where('labschedules.faculty_id',$facultyid)
        //               ->get(['courses.*', 'labschedules.course_id']);

        //   }else if($labroomnumber != ""){
        //     $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
        //               ->join('labs', 'labschedules.lab_id', '=', 'labs.id')
        //               // ->where('courses.term_id', $termid)
        //               // ->where('courses.department_id', $deptid)
        //               ->where('labs.roomnumber',$labroomnumber)
        //               ->get(['courses.*', 'labschedules.course_id']);
        //   }else{
        //     $courseinfo = courses::where('term_id', $termid)->get();
        //   }

          //print_r($courseinfo);




      //------------------------
      

    //   $courseinfo = courses::where([
    //     ['term_id',$termid],
    //     ['department_id',$deptid]
    // ])->first();

      // if($deptid){
      //   $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
      //             ->where('courses.term_id', $termid)                  
      //             ->get(['courses.*', 'labschedules.course_id']);
      // }
          
      // SELECT l.course_id,c.name
      // FROM courses c
      // JOIN labschedules l ON c.id=.l.course_id
      // WHERE c.department_id=1 and l.faculty_id=2

      // $courseinfo = courses::join('labschedules', 'labschedules.course_id', '=', 'courses.id')
      //             ->where('courses.department_id', $deptid)
      //             ->where('labschedules.faculty_id',$facultyid)
      //             ->get(['courses.*', 'labschedules.course_id']);

      return response()->json($courseinfo);      
    }  

    public function getLabschedulebyCourse()
    {
      $id = request(['courseid']);    
      //$labscheduleinfo = labschedule::where('course_id', $id)->get();
      $labscheduleinfo = labschedule::join('courses', 'labschedules.course_id', '=', 'courses.id')
                  ->join('labs', 'labschedules.lab_id', '=', 'labs.id')
                  ->join('users', 'labschedules.faculty_id', '=', 'users.id')
                  ->join('terms', 'labschedules.term_id', '=', 'terms.id')
                  ->where('labschedules.course_id', $id)
                  ->get(['courses.name as course_name' ,'labs.roomnumber as lab_roomnumber','users.name as faculty_name', 'terms.name as term_name','labschedules.day_name as day_name','labschedules.description as description','labschedules.id as id','labschedules.starttime as starttime','labschedules.endtime as endtime']);

      return response()->json($labscheduleinfo);      
    } 
    
    public function getDepartmentByTerm()
    {
      $id = request(['searchtermid']);    
      //$labscheduleinfo = labschedule::where('course_id', $id)->get();
      //$departmentinfo = department::where('department_id', $id)->get();
      $departmentinfo = courses::join('departments', 'courses.department_id', '=', 'departments.id')
                            ->where('courses.term_id', $id)
                            ->distinct()
                            ->get(['departments.name as department_name' ,'departments.id as department_id']);

      return response()->json($departmentinfo);      
    }  

    public function getCourseByDepartment()
    {
      $deptid = request(['searchdeptid']);    
      //$labscheduleinfo = labschedule::where('course_id', $id)->get();
      //$departmentinfo = department::where('department_id', $id)->get();
      // $departmentinfo = courses::join('departments', 'courses.department_id', '=', 'departments.id')
      //                       ->where('courses.term_id', $id)
      //                       ->distinct()
      //                       ->get(['departments.name as department_name' ,'departments.id as department_id']);
      $courseinfo = courses::where('department_id', $deptid)->get();
      return response()->json($courseinfo);      
    }  

    public function getDataFacultyByTerm()
    {
      $termid = request(['searchtermid']);    
      //$labscheduleinfo = labschedule::where('course_id', $id)->get();
      //$departmentinfo = department::where('department_id', $id)->get();
      // $departmentinfo = courses::join('departments', 'courses.department_id', '=', 'departments.id')
      //                       ->where('courses.term_id', $id)
      //                       ->distinct()
      //                       ->get(['departments.name as department_name' ,'departments.id as department_id']);
      //$facultyinfo = courses::where('department_id', $deptid)->get();
      $facultyinfo = labschedule::join('users', 'labschedules.faculty_id', '=', 'users.id')
                            ->where('labschedules.term_id', $termid)
                            ->distinct()
                            ->get(['users.name as user_name' ,'users.id as user_id']);

      return response()->json($facultyinfo);      
    } 
    public function getCoursebyFaculty()
    {
      $termid = request(['searchtermid']);
      $facultyid = request(['searchfacultyid']);    
      //$labscheduleinfo = labschedule::where('course_id', $id)->get();
      //$departmentinfo = department::where('department_id', $id)->get();
      // $departmentinfo = courses::join('departments', 'courses.department_id', '=', 'departments.id')
      //                       ->where('courses.term_id', $id)
      //                       ->distinct()
      //                       ->get(['departments.name as department_name' ,'departments.id as department_id']);
      //$facultyinfo = courses::where('department_id', $deptid)->get();
      $courseinfo = labschedule::join('courses', 'labschedules.course_id', '=', 'courses.id')
                            ->where('labschedules.term_id', $termid)
                            ->where('labschedules.faculty_id', $facultyid)
                            ->distinct()
                            ->get(['courses.*', 'labschedules.course_id']);

      return response()->json($courseinfo);      
    }  
    
    
    
    
    

}
