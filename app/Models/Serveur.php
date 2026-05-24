<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Serveur extends Model
{
    protected $table = 'serveurs';

    protected $fillable = [
        'nomenclature','adresse_ip','login_console','password_console',
        'login_domaine','password_domaine','type','administrateur_id',
    ];

    public function administrateur()
    {
        return $this->belongsTo(Administrateur::class);
    }

    public function guides()
    {
        return $this->hasMany(Guide::class, 'ref_id')
            ->where('type_guide','SERVEUR');
    }
}