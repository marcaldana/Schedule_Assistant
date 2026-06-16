<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorelabtypesRequest;
use App\Http\Requests\UpdatelabtypesRequest;
use App\Models\labtypes;

class LabtypesController extends Controller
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
    public function store(StorelabtypesRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(labtypes $labtypes)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(labtypes $labtypes)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatelabtypesRequest $request, labtypes $labtypes)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(labtypes $labtypes)
    {
        //
    }
    public function getAllData()
    {
        $labtypes = labtypes::all();
        return response()->json($labtypes);
    }

    public function saveData()
    {
        $credentials = request(['lab_type','description']);
        $credentials['status'] = 1;
        
        labtypes::create($credentials);

        return response()->json('Success');
    }

    public function getData()
    {
        $id = request(['labtypeid']);
        // $user = User::findOrFail($id);
        $labtypeinfo = labtypes::where('id', $id)->get();
        return response()->json($labtypeinfo);

    }
}
