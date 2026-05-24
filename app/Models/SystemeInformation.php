<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SystemeInformation extends Model
{
    protected $table = 'systemes_information';

    protected $fillable = [
        'nom_si','lien','login_admin','password_admin',
        'login_user','password_user','division_id','administrateur_id',
    ];

    public function division()
    {
        return $this->belongsTo(Division::class);
    }

    public function administrateur()
    {
        return $this->belongsTo(Administrateur::class);
    }

    public function guides()
    {
        return $this->hasMany(Guide::class, 'ref_id')
            ->where('type_guide','SI');
    }
}
