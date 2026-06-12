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
        Schema::create('evaluations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained()->cascadeOnDelete();
            $table->integer('nilai_raport'); // Contoh: 85, 92
            $table->integer('kehadiran');    // Persentase, contoh: 95, 98
            $table->integer('prestasi');     // Skor 1-5 (1:Tidak ada, 5:Nasional)
            $table->integer('organisasi');   // Skor 1-3 (1:Tidak aktif, 3:Aktif)
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('evaluations');
    }
};