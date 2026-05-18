<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Usuario;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Crear un administrador maestro
        Usuario::firstOrCreate(
            ['email' => 'admin@puno.com'],
            [
                'rol_id' => 1, // Admin
                'nombre' => 'Admin',
                'apellido' => 'Puno',
                'password' => Hash::make('12345678'),
                'email_verified' => true,
                'activo' => true,
                'reputacion' => 5.0,
            ]
        );

        // Crear un usuario de prueba
        Usuario::firstOrCreate(
            ['email' => 'usuario@puno.com'],
            [
                'rol_id' => 3, // Usuario
                'nombre' => 'Juan',
                'apellido' => 'Perez',
                'password' => Hash::make('12345678'),
                'email_verified' => true,
                'activo' => true,
                'reputacion' => 5.0,
            ]
        );
    }
}
