<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Architecture extends Model
{
    protected $table = 'architectures';

    protected $fillable = [
        'image_url','description','systeme_reseau_id'
    ];

    protected $appends = ['url'];

    public function getUrlAttribute()
    {
        return asset('storage/' . $this->image_url);
    }
}