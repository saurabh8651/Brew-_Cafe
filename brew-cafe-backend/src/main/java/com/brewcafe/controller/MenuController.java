
package com.brewcafe.controller;

import com.brewcafe.entity.Menu;
import com.brewcafe.service.MenuService;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.DeleteMapping;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/menu")
public class MenuController {

    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping
    public List<Menu> getAllMenuItems() {
        return menuService.getAllMenuItems();
    }
    @PostMapping
    public Menu addMenuItem(@RequestBody Menu menu) {
        return menuService.addMenuItem(menu);
    }
    @PutMapping("/{id}")
    public Menu updatedMenuItem(
        @PathVariable Long id,
        @RequestBody Menu menu){
            return menuService.updateMenuItem(id,menu);
        }
    @DeleteMapping("/{id}")
    public String deleteMenuItem(@PathVariable Long id ){
        menuService.deleteMenuItem(id);
        return "Menu item deleted successfully!";
    }
}
