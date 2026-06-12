<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Student extends Model
{
    protected $fillable = [
        'nisn',
        'nama',
        'jenis_kelamin',
        'kelas',
        'jurusan',
    ];

    // Relasi ke data nilai kriteria
    public function evaluation(): HasOne
    {
        return $this->hasOne(Evaluation::class);
    }

    // Relasi ke hasil akhir SPK
    public function spkResult(): HasOne
    {
        return $this->hasOne(SpkResult::class);
    }
}