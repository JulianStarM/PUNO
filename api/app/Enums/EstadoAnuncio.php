<?php

namespace App\Enums;

enum EstadoAnuncio: string
{
    case Pendiente = 'pendiente';
    case Aprobado = 'aprobado';
    case Rechazado = 'rechazado';
    case Expirado = 'expirado';

    public function label(): string
    {
        return match ($this) {
            self::Pendiente => 'Pendiente de revisión',
            self::Aprobado => 'Aprobado',
            self::Rechazado => 'Rechazado',
            self::Expirado => 'Expirado',
        };
    }

    public function color(): string
    {
        return match ($this) {
            self::Pendiente => 'warning',
            self::Aprobado => 'success',
            self::Rechazado => 'danger',
            self::Expirado => 'secondary',
        };
    }
}
