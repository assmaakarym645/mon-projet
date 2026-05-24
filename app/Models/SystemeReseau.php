<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SystemeReseau extends Model
{
    protected $table = 'systemes_reseaux';

    protected $fillable = ['type','administrateur_id'];

    public function switches()
    {
        return $this->hasMany(SwitchModel::class, 'systeme_reseau_id');
    }

    public function aals()
    {
        return $this->hasMany(AalCitrix::class, 'systeme_reseau_id');
    }

    public function architecture()
    {
        return $this->hasOne(Architecture::class, 'systeme_reseau_id');
    }
}