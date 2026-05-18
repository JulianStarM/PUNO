<?php

namespace App\Enums;

enum MetodoPago: string
{
    case Yape = 'yape';
    case Plin = 'plin';
    case Tarjeta = 'tarjeta';

    public function label(): string
    {
        return match ($this) {
            self::Yape => 'Yape',
            self::Plin => 'Plin',
            self::Tarjeta => 'Tarjeta',
        };
    }
}
