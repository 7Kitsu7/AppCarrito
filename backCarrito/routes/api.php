<?php

use App\Http\Controllers\ProductoController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::apiResource('productos', ProductoController::class);

// Ruta adicional para el home de la API
Route::get('/', function () {
    return response()->json(['message' => 'API Carrito funcionando']);
});