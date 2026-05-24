<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\Administrateur;

class AuthController extends Controller
{
    // REGISTER
    public function register(Request $request)
    {
        $request->validate([
            'login' => 'required|unique:administrateurs',
            'email' => 'required|email|unique:administrateurs',
            'password' => 'required|min:6',
        ]);

        $admin = Administrateur::create([
            'login' => $request->login,
            'email' => $request->email,
            'password' => Hash::make($request->password),
          'role' => 'admin'      ]);

        $token = $admin->createToken('token')->plainTextToken;

        return response()->json([
            'message' => 'Register success',
            'token' => $token,
            'admin' => $admin
        ]);
    }

    // LOGIN
    public function login(Request $request)
    {
        $admin = Administrateur::where('login', $request->login)->first();

        if (!$admin || !Hash::check($request->password, $admin->password)) {
            return response()->json([
                'error' => 'Invalid login'
            ], 401);
        }

        $token = $admin->createToken('token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'admin' => $admin
        ]);
    }

    // LOGOUT
    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json([
            'success' => true
        ]);
    }
}