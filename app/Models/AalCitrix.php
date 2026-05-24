<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AalCitrix extends Model
{
    protected $table = 'aals_citrix';

    protected $fillable = [
        'nom','adresse_ip','login','password','citrix','systeme_reseau_id'
    ];

    public function systemeReseau()
    {
        return $this->belongsTo(SystemeReseau::class);
    }

    public function guides()
    {
        return $this->hasMany(Guide::class, 'ref_id')
            ->where('type_guide','AAL');
    }
}