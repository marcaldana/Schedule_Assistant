<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Http\Resources\UserResource;

class UserController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth'); 
        // $this->middleware('jwt-auth');       
    }
    // public function index()
    // {
    //     // echo("cccc");
    //     // $users = User::all();
    //     $data['user'] = User::all();
    //     return response()->json(compact( 'data'));   
    //     // return UserResource::collection($users);     
    // }

    // public function index()

	// {
	//     // return User::all();
    //         $data['user'] = User::all();
    //         return response()->json(compact( 'data'));   

	// }

  //   public function show()
	//  {
  //   return User::all();
	// }

    /**
    * Display a listing of the resource.
    *
    * @return \Illuminate\Http\Response
    */
  public function index()
  {
    $users = User::all();
    return response()->json($users);
   // return response([ 'users' => UserResource::collection($users), 'message' => 'Retrieved successfully'], 200);
    // $data = "Only authorized users can see this";
    // return response()->json(compact('data'),200);
  }

  /**
    * Store a newly created resource in storage.
    *
    * @param  \Illuminate\Http\Request  $request
    * @return \Illuminate\Http\Response
    */
  public function store(Request $request)
  {
    $request->validate([
      'name' => 'required|max:255',
    //   'text' => 'required'
    ]);

    $newUser = new User([
      'name' => $request->get('name'),
    //   'text' => $request->get('text')
    ]);

    $newUser->save();

    return response()->json($newUser);
  }

  /**
    * Display the specified resource.
    *
    * @param  int  $id
    * @return \Illuminate\Http\Response
    */
  public function show($id)
  {
    $user = User::findOrFail($id);
    return response()->json($user);
  }

  /**
    * Update the specified resource in storage.
    *
    * @param  \Illuminate\Http\Request  $request
    * @param  int  $id
    * @return \Illuminate\Http\Response
    */
  public function update(Request $request, $id)
  {
    $user = User::findOrFail($id);

    $request->validate([
      'name' => 'required|max:255',
    //   'text' => 'required'
    ]);

    $user->name = $request->get('name');
    // $comment->text = $request->get('text');

    $user->save();

    return response()->json($user);
  }

  /**
    * Remove the specified resource from storage.
    *
    * @param  int  $id
    * @return \Illuminate\Http\Response
    */
  public function destroy($id)
  {
    $user = User::findOrFail($id);
    $user->delete();
    return response()->json($user::all());
  }

    public function getUser()
    {
      $id = request(['uid']);
      // $user = User::findOrFail($id);
      $user = User::where('id', $id)->get();
      return response()->json($user);

      // $id = request(['uid']);
      // print_r("id--"+$id);
      // $users = User::where('id', $id)->get();
      // print_r("users--"+$users);
      // return response()->json($users);

        //return response()->json($users);   
        //return PostResource::collection($users);     
    }

  // public function updstatus(Request $request, $id)
  public function updstatus()
  {
    $id = request(['uid']);
    // $id = request(['uid']);   
    // // $user = User::findOrFail($id);
    // $user = User::findOrFail($id);

    // $user->status = 1;
    // $user->save();

    // return response()->json($user);

    
    $users = User::where('id', $id)->get();
 
    $users->toQuery()->update([
        'status' => 1,
    ]);
    return response()->json($users);

    // $request->validate([
    //   'name' => 'required|max:255',
    // //   'text' => 'required'
    // ]);

    // $user->name = $request->get('name');
    // $comment->text = $request->get('text');

    // $user->status = 1;
    // $user->save();

    // return response()->json($user);
  }

  public function getAllFaculty()
    {
      $id = 2;  // Faculty
      // $user = User::findOrFail($id);
      $user = User::where('usertype', $id)->get();
      return response()->json($user);

      // $id = request(['uid']);
      // print_r("id--"+$id);
      // $users = User::where('id', $id)->get();
      // print_r("users--"+$users);
      // return response()->json($users);

        //return response()->json($users);   
        //return PostResource::collection($users);     
    }

}
