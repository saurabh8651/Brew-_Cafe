
package com.brewcafe.service;

import com.brewcafe.entity.Menu;
import com.brewcafe.repository.MenuRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuService {

    private final MenuRepository menuRepository;

    public MenuService(MenuRepository menuRepository) {
        this.menuRepository = menuRepository;
    }

    public List<Menu> getAllMenuItems() {
        return menuRepository.findAll();
    }
    public Menu addMenuItem(Menu menu) {
    return menuRepository.save(menu);
}
public Menu updateMenuItem(Long id, Menu updatedMenu) {

    Menu existingMenu = menuRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Menu item not found"));

    existingMenu.setName(updatedMenu.getName());
    existingMenu.setDescription(updatedMenu.getDescription());
    existingMenu.setPrice(updatedMenu.getPrice());
    existingMenu.setImageUrl(updatedMenu.getImageUrl());
    existingMenu.setAvailable(updatedMenu.isAvailable());

    return menuRepository.save(existingMenu);
}
public void deleteMenuItem(Long id){
    menuRepository.deleteById(id);
}
}
