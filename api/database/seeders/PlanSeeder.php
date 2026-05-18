<?php

namespace Database\Seeders;

use App\Models\Plan;
use Illuminate\Database\Seeder;

class PlanSeeder extends Seeder
{
    public function run(): void
    {
        $planes = [
            [
                'nombre' => 'Básico',
                'slug' => 'basico',
                'precio' => 5.00,
                'duracion_dias' => 15,
                'max_imagenes' => 3,
                'destacado' => false,
                'premium' => false,
                'beneficios' => ['15 días de publicación', 'Hasta 3 fotos', 'Listado estándar', 'Contacto por WhatsApp'],
            ],
            [
                'nombre' => 'Destacado',
                'slug' => 'destacado',
                'precio' => 15.00,
                'duracion_dias' => 30,
                'max_imagenes' => 6,
                'destacado' => true,
                'premium' => false,
                'beneficios' => ['30 días de publicación', 'Hasta 6 fotos', 'Aparece primero en búsquedas', 'Insignia "Destacado"', 'Soporte por WhatsApp'],
            ],
            [
                'nombre' => 'Premium',
                'slug' => 'premium',
                'precio' => 35.00,
                'duracion_dias' => 45,
                'max_imagenes' => 12,
                'destacado' => true,
                'premium' => true,
                'beneficios' => ['45 días de publicación', 'Hasta 12 fotos', 'Portada de la home', 'Insignia dorada Premium', 'Estadísticas avanzadas', 'Renovación con 20% dto.'],
            ],
        ];

        foreach ($planes as $plan) {
            Plan::updateOrCreate(['slug' => $plan['slug']], $plan);
        }
    }
}
