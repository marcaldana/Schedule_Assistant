<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoretermRequest;
use App\Http\Requests\UpdatetermRequest;
use App\Models\term;

class TermController extends Controller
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
    public function store(StoretermRequest $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(term $term)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(term $term)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatetermRequest $request, term $term)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(term $term)
    {
        //
    }
    public function getAllData()
    {
        $term = term::all();
        return response()->json($term);
    }

    public function saveData()
    {
        $credentials = request(['name','year','description']);
        $credentials['status'] = 1;
        
        term::create($credentials);

        return response()->json('Success');
    }

    public function getData()
    {
        $id = request(['termid']);
        // $user = User::findOrFail($id);
        $term = term::where('id', $id)->get();
        return response()->json($term);

    }   
}
