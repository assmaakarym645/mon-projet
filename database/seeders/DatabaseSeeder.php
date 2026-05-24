<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Admin par défaut ──────────────────────────────────────────────
        DB::table('administrateurs')->insert([
            'login'      => 'admin',
            'password'   => Hash::make('admin123'),
            'email'      => 'admin@province-safi.ma',
            'role'       => 'admin',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        // ── Divisions ─────────────────────────────────────────────────────
        $divisions = ['SPS', 'DFA', 'DAFP', 'DAAJ', 'DBM', 'DSIC', 'DEQ'];
        foreach ($divisions as $div) {
            DB::table('divisions')->insert([
                'nom_division' => $div,
                'created_at'   => now(),
                'updated_at'   => now(),
            ]);
        }

        // ── Systèmes d'information ────────────────────────────────────────
        DB::table('systemes_information')->insert([
            [
                'nom_si'           => 'SPS',
                'lien'             => 'https://sgsv.mi-app.ma/sgsv/',
                'login_admin'      => 'adsafi',
                'password_admin'   => 'sgsvmi@2023',
                'login_user'       => 'adsafi',
                'password_user'    => 'sgsvmi@2023',
                'division_id'      => 1,
                'administrateur_id'=> 1,
                'created_at'       => now(),
                'updated_at'       => now(),
            ],
            [
                'nom_si'           => 'SGBDR',
                'lien'             => 'https://sgbdr.interieur.gov.ma',
                'login_admin'      => 'adminsafi',
                'password_admin'   => 'misgsv@2023',
                'login_user'       => 'adminsafi',
                'password_user'    => 'misgsv@2023',
                'division_id'      => 2,
                'administrateur_id'=> 1,
                'created_at'       => now(),
                'updated_at'       => now(),
            ],
        ]);

        // ── Serveurs ──────────────────────────────────────────────────────
        DB::table('serveurs')->insert([
            [
                'nomenclature'     => 'SRV-AD-01',
                'adresse_ip'       => '192.168.1.10',
                'login_console'    => 'administrator',
                'password_console' => 'Admin@2023',
                'login_domaine'    => 'safi\administrator',
                'password_domaine' => 'Domain@2023',
                'type'             => 'Serveur Active Directory1',
                'administrateur_id'=> 1,
                'created_at'       => now(),
                'updated_at'       => now(),
            ],
        ]);

        // ── Système réseau + switch + AAL ─────────────────────────────────
        DB::table('systemes_reseaux')->insert([
            'type'             => 'Salle Serveurs',
            'administrateur_id'=> 1,
            'created_at'       => now(),
            'updated_at'       => now(),
        ]);

        DB::table('switches')->insert([
            'login'            => 'admin',
            'password'         => 'cisco@2023',
            'nom_hote'         => 'Sw-Passport',
            'adresse_mac'      => 'AA:BB:CC:DD:EE:FF',
            'port_mural'       => '01',
            'interface'        => 'Gi0/1',
            'vlan'             => 'DSIC',
            'division'         => 'DSIC',
            'switch_nom'       => 'Sw-Passport',
            'systeme_reseau_id'=> 1,
            'created_at'       => now(),
            'updated_at'       => now(),
        ]);

        DB::table('aals_citrix')->insert([
            'nom'              => 'RSU1',
            'adresse_ip'       => '10.0.0.1',
            'login'            => 'RSU1',
            'password'         => 'RSU@2023',
            'citrix'           => 'Citrix RSU',
            'systeme_reseau_id'=> 1,
            'created_at'       => now(),
            'updated_at'       => now(),
        ]);
    }
}
