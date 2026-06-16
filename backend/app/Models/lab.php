<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class lab extends Model
{
    use HasFactory;
    protected $fillable = [
        'labtype_id',
        'building_id',
        'roomnumber',
        'capacity',
        'description',
        'status'        
    ];
}
