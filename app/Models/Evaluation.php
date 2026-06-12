<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Evaluation extends Model
{
    protected $fillable = [
        'student_id',
        'nilai_raport',
        'kehadiran',
        'prestasi',
        'organisasi',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }
}