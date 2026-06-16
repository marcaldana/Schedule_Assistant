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
        Schema::create('labs', function (Blueprint $table) {
            $table->id()->autoIncrement()->unique(); 
            $table->unsignedBigInteger('labtype_id');
            $table->unsignedBigInteger('building_id');
            $table->string('roomnumber')->unique();
            $table->integer('capacity');  
            $table->string('description');
            $table->integer('status');  
            $table->timestamps();
            $table->foreign('labtype_id') ->references('id')->on('labtypes')->onDelete('cascade');
            $table->foreign('building_id') ->references('id')->on('buildinginfos')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('labs');
    }
};
