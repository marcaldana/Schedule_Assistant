<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorebuildinginfosRequest;
use App\Http\Requests\UpdatebuildinginfosRequest;
use App\Models\buildinginfos;

class BuildinginfosController extends Controller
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
    public function store(StorebuildinginfosRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(buildinginfos $buildinginfos)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(buildinginfos $buildinginfos)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatebuildinginfosRequest $request, buildinginfos $buildinginfos)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(buildinginfos $buildinginfos)
    {
        //
    }

    public function getAllData()
    {
        $buildinginfos = buildinginfos::all();
        return response()->json($buildinginfos);
    }

    public function saveData()
    {
        $credentials = request(['name','address','description','num_labs']);
        $credentials['status'] = 1;
        
        buildinginfos::create($credentials);

        return response()->json('Success');
    }

    public function getData()
    {
        $id = request(['buildinginfosid']);
        // $user = User::findOrFail($id);
        $buildinginfos = buildinginfos::where('id', $id)->get();
        return response()->json($buildinginfos);

    }
}
