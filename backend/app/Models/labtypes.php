<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class labtypes extends Model
{
    use HasFactory;
    protected $fillable = [
        'lab_type',
        'description',
        'status'       
    ];
}
