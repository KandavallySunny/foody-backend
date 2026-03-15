package com.foody.foodybackend;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;

@Component
public class DataInitializer {

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @PostConstruct
    public void init() {
        if (restaurantRepository.count() == 0) {
            // Restaurant 1: Burger King
            Restaurant r1 = new Restaurant();
            r1.setName("Burger King");
            r1.setCuisine("American, Fast Food");
            r1.setImageUrl("https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80");
            r1.setRating(4.3);
            r1.setDeliveryTime(25);
            r1.setLocation("Indiranagar");
            restaurantRepository.save(r1);

            Category c1 = new Category(null, "Burgers", r1, new ArrayList<>());
            categoryRepository.save(c1);

            MenuItem m1 = new MenuItem(null, "Whopper Junior", "Flame grilled patty with fresh veggies", 169.0, "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=60", false, c1);
            MenuItem m2 = new MenuItem(null, "Crispy Veg Burger", "The all-time favorite crispy veg patty", 129.0, "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=60", true, c1);
            menuItemRepository.saveAll(Arrays.asList(m1, m2));

            // Restaurant 2: Pizza Hut
            Restaurant r2 = new Restaurant();
            r2.setName("Pizza Hut");
            r2.setCuisine("Pizzas");
            r2.setImageUrl("https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80");
            r2.setRating(4.1);
            r2.setDeliveryTime(35);
            r2.setLocation("Koramangala");
            restaurantRepository.save(r2);

            Category c2 = new Category(null, "Recommended", r2, new ArrayList<>());
            categoryRepository.save(c2);

            MenuItem m3 = new MenuItem(null, "Margherita Pizza", "Classic cheese and tomato sauce", 249.0, "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=60", true, c2);
            MenuItem m4 = new MenuItem(null, "Pepperoni Pizza", "Italian pepperoni and cheese", 399.0, "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=60", false, c2);
            menuItemRepository.saveAll(Arrays.asList(m3, m4));

            // Restaurant 3: Chinese Wok
            Restaurant r3 = new Restaurant();
            r3.setName("Chinese Wok");
            r3.setCuisine("Chinese, Asian");
            r3.setImageUrl("https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80");
            r3.setRating(4.0);
            r3.setDeliveryTime(30);
            r3.setLocation("HSR Layout");
            restaurantRepository.save(r3);

            Category c3 = new Category(null, "Noodles & Rice", r3, new ArrayList<>());
            categoryRepository.save(c3);

            MenuItem m5 = new MenuItem(null, "Hakka Noodles", "Wok-tossed noodles with veggies", 180.0, "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=500&q=60", true, c3);
            MenuItem m6 = new MenuItem(null, "Schezwan Fried Rice", "Spicy fried rice with secret sauce", 195.0, "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=60", true, c3);
            menuItemRepository.saveAll(Arrays.asList(m5, m6));

            // Restaurant 4: Subway
            Restaurant r4 = new Restaurant();
            r4.setName("Subway");
            r4.setCuisine("Salads, Healthy Food");
            r4.setImageUrl("https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800");
            r4.setRating(4.5);
            r4.setDeliveryTime(20);
            r4.setLocation("Indiranagar");
            restaurantRepository.save(r4);

            Category c4 = new Category(null, "Best Sellers", r4, new ArrayList<>());
            categoryRepository.save(c4);
            MenuItem m7 = new MenuItem(null, "Veggie Delite", "A simple and delicious sub", 210.0, "https://upload.wikimedia.org/wikipedia/commons/2/2b/Submarine_sandwich_sub_subway.jpg", true, c4);
            menuItemRepository.save(m7);

            // Restaurant 5: KFC
            Restaurant r5 = new Restaurant();
            r5.setName("KFC");
            r5.setCuisine("Fried Chicken");
            r5.setImageUrl("https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=800");
            r5.setRating(4.2);
            r5.setDeliveryTime(25);
            r5.setLocation("MG Road");
            restaurantRepository.save(r5);

            Category c5 = new Category(null, "Buckets", r5, new ArrayList<>());
            categoryRepository.save(c5);
            MenuItem m8 = new MenuItem(null, "Hot & Spicy Chicken", "4 pieces of hot and spicy chicken", 450.0, "https://images.unsplash.com/photo-1626082896492-766af4eb6501?auto=format&fit=crop&q=80&w=800", false, c5);
            menuItemRepository.save(m8);

            // Restaurant 6: Wow! Momo
            Restaurant r6 = new Restaurant();
            r6.setName("Wow! Momo");
            r6.setCuisine("Tibetan, Authentic");
            r6.setImageUrl("https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=800&q=80");
            r6.setRating(4.4);
            r6.setDeliveryTime(15);
            r6.setLocation("Brigade Road");
            restaurantRepository.save(r6);

            Category c6 = new Category(null, "Momos", r6, new ArrayList<>());
            categoryRepository.save(c6);
            MenuItem m9 = new MenuItem(null, "Veg Steamed Momos", "Steamed momos with veggie filling", 150.0, "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=500&q=60", true, c6);
            MenuItem m10 = new MenuItem(null, "Chicken Momos", "Traditional chicken steamed momos", 180.0, "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=500&q=60", false, c6);
            menuItemRepository.saveAll(Arrays.asList(m9, m10));

            // Restaurant 7: McDonald's
            Restaurant r7 = new Restaurant();
            r7.setName("McDonald's");
            r7.setCuisine("Burgers, Beverages");
            r7.setImageUrl("https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800");
            r7.setRating(4.3);
            r7.setDeliveryTime(20);
            r7.setLocation("Koramangala");
            restaurantRepository.save(r7);

            Category c7 = new Category(null, "Value Meals", r7, new ArrayList<>());
            categoryRepository.save(c7);
            MenuItem m11 = new MenuItem(null, "McAloo Tikki", "The classic potato patty burger", 89.0, "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=500", true, c7);
            MenuItem m12 = new MenuItem(null, "McSpicy Chicken Burger", "Spicy chicken patty with lettuce", 175.0, "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&q=80&w=500", false, c7);
            menuItemRepository.saveAll(Arrays.asList(m11, m12));
        }
    }
}
