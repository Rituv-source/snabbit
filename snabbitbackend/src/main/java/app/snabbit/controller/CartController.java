package app.snabbit.controller;

import app.snabbit.model.Cart;
import app.snabbit.service.CartItemService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class CartController {
    private final CartItemService cartItemService;
    public CartController(CartItemService cartItemService) {
        this.cartItemService = cartItemService;
    }
    @GetMapping("/cart/{email}")
    public List<Cart> getUserCart(@PathVariable("email") String email) {
        return cartItemService.findAllByEmail(email);
    }
    @PostMapping("/cart")
    public Cart addToCart(@RequestBody Cart cartItem) {
        return cartItemService.saveCartItem(cartItem);
    }
    @DeleteMapping("/cart/{uniqueid}")
    public Cart deleteCartItem(@PathVariable("uniqueid") String uniqueid) {
        return cartItemService.deleteCartItemById(uniqueid);
    }
}