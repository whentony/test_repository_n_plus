<?php

class UserController {
    public function getOrders() {
        $users = User::all();
        $orders = [];
        
        foreach($users as $user) {
            // Isso deve disparar o alerta de N+1
            $orders[] = Order::where('user_id', $user->id)->first();
        }
        
        return $orders;
    }
}
