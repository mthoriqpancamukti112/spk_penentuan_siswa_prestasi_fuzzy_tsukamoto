<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SpkResult extends Model
{
    protected $fillable = [
        'student_id',
        'nilai_akhir',
        'kesimpulan',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }
}