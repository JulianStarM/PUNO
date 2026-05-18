<?php

namespace Database\Seeders;

use App\Models\Categoria;
use Illuminate\Database\Seeder;

class CategoriaSeeder extends Seeder
{
    public function run(): void
    {
        $categorias = [
            ['nombre' => 'Cuartos',   'slug' => 'cuartos',   'emoji' => '🛏️', 'descripcion' => 'Alquiler de cuartos y habitaciones', 'orden' => 1],
            ['nombre' => 'Trabajos',  'slug' => 'trabajos',  'emoji' => '💼', 'descripcion' => 'Ofertas de trabajo y empleo',       'orden' => 2],
            ['nombre' => 'Servicios', 'slug' => 'servicios', 'emoji' => '🛠️', 'descripcion' => 'Servicios profesionales y oficios', 'orden' => 3],
        ];

        foreach ($categorias as $cat) {
            Categoria::updateOrCreate(['slug' => $cat['slug']], $cat);
        }
    }
}
