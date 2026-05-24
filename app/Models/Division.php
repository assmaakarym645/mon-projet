<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Division extends Model
{
    protected $table = 'divisions';

    protected $fillable = ['nom_division'];

    public function systemesInformation()
    {
        return $this->hasMany(SystemeInformation::class);
    }
}