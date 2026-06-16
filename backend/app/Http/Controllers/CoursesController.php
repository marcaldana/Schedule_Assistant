<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorecoursesRequest;
use App\Http\Requests\UpdatecoursesRequest;
use App\Models\courses;

class CoursesController extends Controller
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
    public function store(StorecoursesRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(courses $courses)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(courses $courses)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatecoursesRequest $request, courses $courses)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(courses $courses)
    {
        //
    }
    public function getAllData()
    {
      $cources = courses::all();
      return response()->json($cources);     
    }
    /**
     * Store a newly created resource in storage.
     */
    public function saveData()
    {
        //
        $credentials = request(['name','description','department_id','term_id']);
        // $credentials['status'] = 0;
        
        courses::create($credentials);

        return response()->json('Success');
    }
    

    public function getData()
    {
      $id = request(['courseid']);
      // $user = User::findOrFail($id);
      $courseinfo = courses::where('id', $id)->get();
      return response()->json($courseinfo);      
    }


}
