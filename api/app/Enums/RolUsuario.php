<?php

namespace App\Enums;

enum RolUsuario: string
{
    case User = 'user';
    case Admin = 'admin';

    public function label(): string
    {
        return match ($this) {
            self::User => 'Usuario',
            self::Admin => 'Administrador',
        };
    }

    public function isAdmin(): bool
    {
        return $this === self::Admin;
    }
}
