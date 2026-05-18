<?php

namespace Database\Seeders;

use App\Enums\RolUsuario;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@punoclasificados.com'],
            [
                'nombre' => 'Admin PunoClasificados',
                'email' => 'admin@punoclasificados.com',
                'password' => Hash::make('admin123'),
                'whatsapp' => '51987654321',
                'rol' => RolUsuario::Admin,
                'activo' => true,
                'email_verified_at' => now(),
            ]
        );
    }
}
