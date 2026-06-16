<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorelabRequest;
use App\Http\Requests\UpdatelabRequest;
use App\Models\lab;

class LabController extends Controller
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
    public function store(StorelabRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(lab $lab)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(lab $lab)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatelabRequest $request, lab $lab)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(lab $lab)
    {
        //
    }
    public function getAllData()
    {
        $lab = lab::all();
        return response()->json($lab);
    }

    public function saveData()
    {
        $credentials = request(['labtype_id','building_id','roomnumber','capacity','description']);
        $credentials['status'] = 1;
        // echo($credentials);
        // die;
        lab::create($credentials);

        return response()->json('Success');
    }

    public function getData()
    {
        $id = request(['labid']);
        // $user = User::findOrFail($id);
        $lab = lab::where('id', $id)->get();
        return response()->json($lab);

    }

    public function getAllRoomnumber()
    {
        // $lab = lab::all();
        $labroomnumbers = lab::get()
                            ->map
                            ->only(['id', 'roomnumber']);
        return response()->json($labroomnumbers);
    }
    
}
