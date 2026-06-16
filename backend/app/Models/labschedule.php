<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class labschedule extends Model
{
    use HasFactory;
    protected $fillable = [
        'course_id',
        'lab_id',
        'faculty_id',
        'term_id',
        'day_name',
        'description',
        'status',
        'starttime',
        'endtime'
    ];
    
}
