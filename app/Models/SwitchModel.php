<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SwitchModel extends Model
{
    protected $table = 'switches';

    protected $fillable = [
        'login','password','nom_hote','adresse_mac',
        'port_mural','interface','vlan','division','switch_nom','systeme_reseau_id',
    ];

    public function systemeReseau()
    {
        return $this->belongsTo(SystemeReseau::class);
    }

    public function guides()
    {
        return $this->hasMany(Guide::class, 'ref_id')
            ->where('type_guide','SWITCH');
    }
}