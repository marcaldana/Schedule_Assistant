<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoredepartmentRequest;
use App\Http\Requests\UpdatedepartmentRequest;
use App\Models\department;

class DepartmentController extends Controller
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
    public function store(StoredepartmentRequest $request)
    {
        //        
    }
    public function getAllData()
    {
      $department = department::all();
      return response()->json($department);
     // return response([ 'users' => UserResource::collection($users), 'message' => 'Retrieved successfully'], 200);
      // $data = "Only authorized users can see this";
      // return response()->json(compact('data'),200);
    }
    /**
     * Store a newly created resource in storage.
     */
    public function saveData()
    {
        //
        $credentials = request(['name','description']);
        // $credentials['status'] = 0;
        
        department::create($credentials);

        return response()->json('Success');
    }
    

    public function getData()
    {
      $id = request(['deptid']);
      // $user = User::findOrFail($id);
      $deptinfo = department::where('id', $id)->get();
      return response()->json($deptinfo);

      // $id = request(['uid']);
      // print_r("id--"+$id);
      // $users = User::where('id', $id)->get();
      // print_r("users--"+$users);
      // return response()->json($users);

        //return response()->json($users);   
        //return PostResource::collection($users);     
    }

    /**
     * Display the specified resource.
     */
    public function show(department $department)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(department $department)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatedepartmentRequest $request, department $department)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(department $department)
    {
        //
    }
}
