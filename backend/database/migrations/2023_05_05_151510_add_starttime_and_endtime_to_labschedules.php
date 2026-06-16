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
        Schema::table('labschedules', function (Blueprint $table) {
            //
            $table->string('starttime');
            $table->string('endtime');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('labschedules', function (Blueprint $table) {
            //
            $table->dropColumn(['starttime',  'endtime']);
        });
    }
};
