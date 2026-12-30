package org.yearup.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.yearup.models.Order;
import org.yearup.models.User;
import org.yearup.service.OrderService;
import org.yearup.service.UserService;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/orders")
@CrossOrigin
public class OrderController {
    private final OrderService orderService;
    private final UserService userService;

    public OrderController(OrderService orderService, UserService userService)
    {
        this.orderService = orderService;
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<Order> checkout(Principal principal)
    {
        String userName = principal.getName();
        User user = userService.getByUserName(userName);
        int userId = user.getId();
        Order order = orderService.checkout(userId);
        return ResponseEntity.status(201).body(order);
    }

    @GetMapping
    public ResponseEntity<List<Order>> getOrderHistory(Principal principal)
    {
        String userName = principal.getName();
        User user = userService.getByUserName(userName);
        List<Order> orders = orderService.getOrdersByUserId(user.getId());
        return ResponseEntity.ok(orders);
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<Map<String, Object>> getOrderDetails(@PathVariable int orderId, Principal principal)
    {
        String userName = principal.getName();
        User user = userService.getByUserName(userName);
        Map<String, Object> order = orderService.getOrderDetails(orderId, user.getId());
        return ResponseEntity.ok(order);
    }

}
