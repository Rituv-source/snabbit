package app.snabbit.service;

import app.snabbit.model.Cart;

import java.util.List;

public interface CartItemService {
    Cart saveCartItem(Cart cartItem);
    List<Cart> findAllByEmail(String email);
    Cart deleteCartItemById(String uniqueid);
}
