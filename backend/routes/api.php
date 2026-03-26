<?php

use App\Http\Controllers\Api\ActualiteController;
use App\Http\Controllers\Api\AgenceController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BannerController;
use App\Http\Controllers\Api\CarriereController;
use App\Http\Controllers\Api\CarteController;
use App\Http\Controllers\Api\CategoriepartenaireController;
use App\Http\Controllers\Api\FaqController;
use App\Http\Controllers\Api\GouvernanceController;
use App\Http\Controllers\Api\Newletter;
use App\Http\Controllers\Api\PackController;
use App\Http\Controllers\Api\PartenaireController;
use App\Http\Controllers\Api\ProduitController;
use App\Http\Controllers\Api\PubController;
use Illuminate\Support\Facades\Route;


Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource("faqs",FaqController::class);
    Route::apiResource("banners",BannerController::class);
    Route::apiResource("pubs",PubController::class);
    Route::apiResource("actualites",ActualiteController::class);
    Route::apiResource("gouvernances",GouvernanceController::class);
    Route::apiResource("carrieres",CarriereController::class);
    Route::apiResource("categorie-partenaires", CategoriepartenaireController::class);
    Route::apiResource("partenaires",PartenaireController::class);
    Route::apiResource("cartes",CarteController::class);
    Route::apiResource("packs",PackController::class);
    Route::apiResource('produits', ProduitController::class);
    Route::apiResource('agences', AgenceController::class);
    Route::apiResource('newsletters',Newletter::class);
    Route::post('/logout', [AuthController::class, 'logout']);
});