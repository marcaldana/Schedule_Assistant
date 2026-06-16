<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('labschedules', function (Blueprint $table) {
            $table->id()->autoIncrement()->unique(); 
            $table->unsignedBigInteger('course_id');
            $table->unsignedBigInteger('lab_id');
            $table->unsignedBigInteger('faculty_id');
            $table->unsignedBigInteger('term_id');
            $table->string('day_name');            
            $table->string('description');
            $table->integer('status');  
            $table->timestamps();
            $table->foreign('course_id') ->references('id')->on('courses')->onDelete('cascade');
            $table->foreign('lab_id') ->references('id')->on('labs')->onDelete('cascade');
            $table->foreign('faculty_id') ->references('id')->on('users')->onDelete('cascade');
            $table->foreign('term_id') ->references('id')->on('terms')->onDelete('cascade');
        });        
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('labschedules');
    }
};
