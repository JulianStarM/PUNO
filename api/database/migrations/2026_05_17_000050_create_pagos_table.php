<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pagos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('anuncio_id')->constrained('anuncios')->cascadeOnDelete();
            $table->foreignId('usuario_id')->constrained('usuarios');
            $table->unsignedTinyInteger('plan_id');
            $table->foreign('plan_id')->references('id')->on('planes_destacados');
            $table->decimal('monto', 8, 2);
            $table->string('metodo_pago', 15); // yape, plin, tarjeta
            $table->string('comprobante_path')->nullable();
            $table->string('estado', 15)->default('pendiente'); // pendiente, validado, rechazado
            $table->foreignId('validado_por')->nullable()->constrained('usuarios');
            $table->timestamp('validado_en')->nullable();
            $table->text('notas_admin')->nullable();
            $table->timestamps();

            $table->index('estado');
            $table->index('usuario_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pagos');
    }
};
