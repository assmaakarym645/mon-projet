<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

use App\Models\SystemeInformation;
use App\Models\Serveur;
use App\Models\SystemeReseau;

class Administrateur extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'administrateurs';

    protected $fillable = [
        'login',
        'password',
        'email',
        'role',
    ];

    protected $hidden = [
        'password',
        'remember_token'
    ];

    // ================= RELATIONS =================

    public function systemesInformation()
    {
        return $this->hasMany(SystemeInformation::class);
    }

    public function serveurs()
    {
        return $this->hasMany(Serveur::class);
    }

    public function systemesReseaux()
    {
        return $this->hasMany(SystemeReseau::class);
    }
}