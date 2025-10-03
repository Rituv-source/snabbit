package app.snabbit.repository;

import app.snabbit.model.Cart;

import java.util.List;

public interface CartItemRepository {

    List<Cart> showByEmail(String email);
    Cart save(Cart cartItem);
    Cart delete(String uniqueid);
}
