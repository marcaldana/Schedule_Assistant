<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class buildinginfos extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'address',
        'description',
        'num_labs',
        'status'       
    ];
}
