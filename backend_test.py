#!/usr/bin/env python3
"""
Backend API Tests for Top iFood Vila Velha Platform - EXPANDED VERSION
Tests all restaurant ranking, filtering, and specialty ranking endpoints with REAL Vila Velha restaurants
"""

import requests
import json
import sys
import os
from typing import Dict, List, Any

# Get base URL from environment
BASE_URL = os.getenv('NEXT_PUBLIC_BASE_URL', 'https://bestfoodvila.preview.emergentagent.com')
API_BASE = f"{BASE_URL}/api"

class TopiFoodVVBackendTester:
    def __init__(self):
        self.test_results = []
        self.total_tests = 0
        self.passed_tests = 0
        
    def log_test(self, test_name: str, passed: bool, message: str = "", data: Any = None):
        """Log test results"""
        self.total_tests += 1
        if passed:
            self.passed_tests += 1
            
        result = {
            "test": test_name,
            "status": "PASS" if passed else "FAIL",
            "message": message,
            "data": data
        }
        self.test_results.append(result)
        
        status_icon = "✅" if passed else "❌"
        print(f"{status_icon} {test_name}: {message}")
        
    def test_get_all_restaurants(self):
        """Test GET /api/restaurants - List all real Vila Velha restaurants"""
        try:
            response = requests.get(f"{API_BASE}/restaurants", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                restaurants = data.get('restaurants', [])
                
                if len(restaurants) == 15:
                    # Verify expected REAL restaurants are present
                    restaurant_names = [r['name'] for r in restaurants]
                    expected_real_restaurants = [
                        "Preferito Restaurante e Pizzaria", "Terra À Vista", "Atlântica Praia da Costa",
                        "Chicohamburger", "Burgueto", "Oakberry Açaí", "Fishbowl Poke"
                    ]
                    
                    found_restaurants = [name for name in expected_real_restaurants if name in restaurant_names]
                    
                    if len(found_restaurants) >= 5:
                        self.log_test("GET /api/restaurants", True, 
                                    f"Retrieved {len(restaurants)} real Vila Velha restaurants successfully")
                        return restaurants
                    else:
                        self.log_test("GET /api/restaurants", False, 
                                    f"Missing expected real restaurants. Found: {found_restaurants}")
                else:
                    self.log_test("GET /api/restaurants", False, 
                                f"Expected 15 restaurants, got {len(restaurants)}")
            else:
                self.log_test("GET /api/restaurants", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("GET /api/restaurants", False, f"Request failed: {str(e)}")
            
        return []
    
    def test_filter_by_category(self):
        """Test GET /api/restaurants?category=Pizza - Filter by category"""
        try:
            response = requests.get(f"{API_BASE}/restaurants?category=Pizza", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                restaurants = data.get('restaurants', [])
                
                # Should find Pizza do Bairro and possibly others with Pizza subcategory
                pizza_restaurants = [r for r in restaurants if 
                                   'pizza' in r['category'].lower() or 
                                   any('pizza' in sub.lower() for sub in r.get('subcategories', []))]
                
                if len(pizza_restaurants) > 0:
                    pizza_names = [r['name'] for r in pizza_restaurants]
                    self.log_test("Filter by Pizza category", True, 
                                f"Found {len(pizza_restaurants)} pizza restaurants: {pizza_names}")
                else:
                    self.log_test("Filter by Pizza category", False, 
                                "No pizza restaurants found")
            else:
                self.log_test("Filter by Pizza category", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Filter by Pizza category", False, f"Request failed: {str(e)}")
    
    def test_sort_by_rating(self):
        """Test GET /api/restaurants?sort=rating - Sort by rating"""
        try:
            response = requests.get(f"{API_BASE}/restaurants?sort=rating", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                restaurants = data.get('restaurants', [])
                
                if len(restaurants) > 1:
                    # Check if sorted by rating (descending)
                    ratings = [r['rating'] for r in restaurants]
                    is_sorted = all(ratings[i] >= ratings[i+1] for i in range(len(ratings)-1))
                    
                    if is_sorted:
                        top_restaurant = restaurants[0]
                        self.log_test("Sort by rating", True, 
                                    f"Sorted correctly. Top rated: {top_restaurant['name']} ({top_restaurant['rating']}⭐)")
                    else:
                        self.log_test("Sort by rating", False, 
                                    f"Not properly sorted by rating. Ratings: {ratings[:5]}")
                else:
                    self.log_test("Sort by rating", False, "Insufficient restaurants to test sorting")
            else:
                self.log_test("Sort by rating", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Sort by rating", False, f"Request failed: {str(e)}")
    
    def test_sort_by_delivery_time(self):
        """Test GET /api/restaurants?sort=deliveryTime - Sort by delivery time"""
        try:
            response = requests.get(f"{API_BASE}/restaurants?sort=deliveryTime", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                restaurants = data.get('restaurants', [])
                
                if len(restaurants) > 1:
                    # Extract delivery times and check sorting
                    delivery_times = []
                    for r in restaurants:
                        time_str = r['deliveryTime'].split('-')[0]  # Get minimum time
                        delivery_times.append(int(time_str))
                    
                    is_sorted = all(delivery_times[i] <= delivery_times[i+1] for i in range(len(delivery_times)-1))
                    
                    if is_sorted:
                        fastest = restaurants[0]
                        self.log_test("Sort by delivery time", True, 
                                    f"Sorted correctly. Fastest: {fastest['name']} ({fastest['deliveryTime']})")
                    else:
                        self.log_test("Sort by delivery time", False, 
                                    f"Not properly sorted by delivery time. Times: {delivery_times[:5]}")
                else:
                    self.log_test("Sort by delivery time", False, "Insufficient restaurants to test sorting")
            else:
                self.log_test("Sort by delivery time", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Sort by delivery time", False, f"Request failed: {str(e)}")
    
    def test_sort_by_delivery_fee(self):
        """Test GET /api/restaurants?sort=deliveryFee - Sort by delivery fee"""
        try:
            response = requests.get(f"{API_BASE}/restaurants?sort=deliveryFee", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                restaurants = data.get('restaurants', [])
                
                if len(restaurants) > 1:
                    # Check if sorted by delivery fee (ascending)
                    fees = [r['deliveryFee'] for r in restaurants]
                    is_sorted = all(fees[i] <= fees[i+1] for i in range(len(fees)-1))
                    
                    if is_sorted:
                        cheapest = restaurants[0]
                        self.log_test("Sort by delivery fee", True, 
                                    f"Sorted correctly. Cheapest: {cheapest['name']} (R$ {cheapest['deliveryFee']:.2f})")
                    else:
                        self.log_test("Sort by delivery fee", False, 
                                    f"Not properly sorted by delivery fee. Fees: {fees[:5]}")
                else:
                    self.log_test("Sort by delivery fee", False, "Insufficient restaurants to test sorting")
            else:
                self.log_test("Sort by delivery fee", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Sort by delivery fee", False, f"Request failed: {str(e)}")
    
    def test_sort_by_orders(self):
        """Test GET /api/restaurants?sort=orders - Sort by popularity (total orders)"""
        try:
            response = requests.get(f"{API_BASE}/restaurants?sort=orders", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                restaurants = data.get('restaurants', [])
                
                if len(restaurants) > 1:
                    # Check if sorted by total orders (descending)
                    orders = [r['totalOrders'] for r in restaurants]
                    is_sorted = all(orders[i] >= orders[i+1] for i in range(len(orders)-1))
                    
                    if is_sorted:
                        most_popular = restaurants[0]
                        self.log_test("Sort by orders", True, 
                                    f"Sorted correctly. Most popular: {most_popular['name']} ({most_popular['totalOrders']} orders)")
                    else:
                        self.log_test("Sort by orders", False, 
                                    f"Not properly sorted by orders. Orders: {orders[:5]}")
                else:
                    self.log_test("Sort by orders", False, "Insufficient restaurants to test sorting")
            else:
                self.log_test("Sort by orders", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Sort by orders", False, f"Request failed: {str(e)}")
    
    def test_get_rankings(self):
        """Test GET /api/rankings - Get organized rankings"""
        try:
            response = requests.get(f"{API_BASE}/rankings", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                expected_categories = ['topRated', 'fastestDelivery', 'bestValue', 'mostPopular']
                missing_categories = [cat for cat in expected_categories if cat not in data]
                
                if not missing_categories:
                    # Verify each ranking has restaurants
                    all_valid = True
                    ranking_info = {}
                    
                    for category in expected_categories:
                        restaurants = data[category]
                        if len(restaurants) > 0:
                            ranking_info[category] = f"{len(restaurants)} restaurants"
                        else:
                            all_valid = False
                            ranking_info[category] = "EMPTY"
                    
                    if all_valid:
                        self.log_test("GET /api/rankings", True, 
                                    f"All rankings populated: {ranking_info}")
                    else:
                        self.log_test("GET /api/rankings", False, 
                                    f"Some rankings empty: {ranking_info}")
                else:
                    self.log_test("GET /api/rankings", False, 
                                f"Missing ranking categories: {missing_categories}")
            else:
                self.log_test("GET /api/rankings", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("GET /api/rankings", False, f"Request failed: {str(e)}")
    
    def test_rankings_filtered_by_category(self):
        """Test GET /api/rankings?category=Italiana - Rankings filtered by category"""
        try:
            response = requests.get(f"{API_BASE}/rankings?category=Italiana", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Check if we have rankings
                if 'topRated' in data and len(data['topRated']) > 0:
                    # Verify restaurants are Italian or have Italian subcategories
                    italian_restaurants = []
                    for restaurant in data['topRated']:
                        if ('italiana' in restaurant['category'].lower() or 
                            any('italiana' in sub.lower() for sub in restaurant.get('subcategories', []))):
                            italian_restaurants.append(restaurant['name'])
                    
                    if len(italian_restaurants) > 0:
                        self.log_test("Rankings filtered by Italiana", True, 
                                    f"Found Italian restaurants: {italian_restaurants}")
                    else:
                        self.log_test("Rankings filtered by Italiana", False, 
                                    "No Italian restaurants found in filtered results")
                else:
                    self.log_test("Rankings filtered by Italiana", False, 
                                "No restaurants in filtered rankings")
            else:
                self.log_test("Rankings filtered by Italiana", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Rankings filtered by Italiana", False, f"Request failed: {str(e)}")
    
    def test_get_restaurant_details(self):
        """Test GET /api/restaurants/[id] - Get specific restaurant details"""
        try:
            # First get all restaurants to get a valid ID
            response = requests.get(f"{API_BASE}/restaurants", timeout=10)
            if response.status_code == 200:
                restaurants = response.json().get('restaurants', [])
                if len(restaurants) > 0:
                    test_restaurant = restaurants[0]
                    restaurant_id = test_restaurant['id']
                    
                    # Now test getting specific restaurant
                    detail_response = requests.get(f"{API_BASE}/restaurants/{restaurant_id}", timeout=10)
                    
                    if detail_response.status_code == 200:
                        detail_data = detail_response.json()
                        restaurant = detail_data.get('restaurant')
                        
                        if restaurant and restaurant['id'] == restaurant_id:
                            # Verify all expected fields are present
                            required_fields = ['name', 'description', 'category', 'rating', 'deliveryTime', 
                                             'deliveryFee', 'address', 'phone', 'popularDishes']
                            missing_fields = [field for field in required_fields if field not in restaurant]
                            
                            if not missing_fields:
                                self.log_test("Get restaurant details", True, 
                                            f"Retrieved complete details for {restaurant['name']}")
                            else:
                                self.log_test("Get restaurant details", False, 
                                            f"Missing fields: {missing_fields}")
                        else:
                            self.log_test("Get restaurant details", False, 
                                        "Restaurant data not properly returned")
                    else:
                        self.log_test("Get restaurant details", False, 
                                    f"HTTP {detail_response.status_code}: {detail_response.text}")
                else:
                    self.log_test("Get restaurant details", False, 
                                "No restaurants available to test details")
            else:
                self.log_test("Get restaurant details", False, 
                            "Could not fetch restaurants list for testing")
                
        except Exception as e:
            self.log_test("Get restaurant details", False, f"Request failed: {str(e)}")
    
    def test_get_restaurant_not_found(self):
        """Test GET /api/restaurants/[invalid_id] - Handle not found"""
        try:
            invalid_id = "invalid-restaurant-id-12345"
            response = requests.get(f"{API_BASE}/restaurants/{invalid_id}", timeout=10)
            
            if response.status_code == 404:
                data = response.json()
                if 'error' in data:
                    self.log_test("Restaurant not found handling", True, 
                                "Correctly returns 404 for invalid restaurant ID")
                else:
                    self.log_test("Restaurant not found handling", False, 
                                "404 returned but no error message")
            else:
                self.log_test("Restaurant not found handling", False, 
                            f"Expected 404, got HTTP {response.status_code}")
                
        except Exception as e:
            self.log_test("Restaurant not found handling", False, f"Request failed: {str(e)}")
    
    def test_get_categories(self):
        """Test GET /api/categories - List available categories"""
        try:
            response = requests.get(f"{API_BASE}/categories", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                categories = data.get('categories', [])
                subcategories = data.get('subcategories', [])
                
                expected_categories = ['Italiana', 'Pizza', 'Steakhouse', 'Hamburgueria', 
                                     'Açaí e Vitaminas', 'Japonesa', 'Fast Food', 'Salgaderia', 
                                     'Lanchonete', 'Frutos do Mar', 'Churrascaria']
                found_categories = [cat for cat in expected_categories if cat in categories]
                
                if len(found_categories) >= 8:
                    self.log_test("GET /api/categories", True, 
                                f"Retrieved {len(categories)} categories and {len(subcategories)} subcategories")
                else:
                    self.log_test("GET /api/categories", False, 
                                f"Missing expected categories. Found: {found_categories}")
            else:
                self.log_test("GET /api/categories", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("GET /api/categories", False, f"Request failed: {str(e)}")
    
    def test_get_specialties(self):
        """Test GET /api/specialties - List all available specialties"""
        try:
            response = requests.get(f"{API_BASE}/specialties", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                specialties = data.get('specialties', [])
                
                expected_specialties = ['Melhor Pizza', 'Melhor Hambúrguer', 'Melhor Moqueca', 
                                      'Melhor Açaí', 'Melhor Coxinha', 'Melhor Sushi', 'Melhor Picanha']
                found_specialties = [spec for spec in expected_specialties if spec in specialties]
                
                if len(found_specialties) >= 5:
                    self.log_test("GET /api/specialties", True, 
                                f"Retrieved {len(specialties)} specialties: {specialties}")
                else:
                    self.log_test("GET /api/specialties", False, 
                                f"Missing expected specialties. Found: {found_specialties}")
            else:
                self.log_test("GET /api/specialties", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("GET /api/specialties", False, f"Request failed: {str(e)}")
    
    def test_get_specialty_rankings_all(self):
        """Test GET /api/specialty-rankings - Get all specialty rankings"""
        try:
            response = requests.get(f"{API_BASE}/specialty-rankings", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                specialty_rankings = data.get('specialtyRankings', {})
                
                expected_specialties = ['Melhor Pizza', 'Melhor Hambúrguer', 'Melhor Moqueca']
                found_specialties = [spec for spec in expected_specialties if spec in specialty_rankings]
                
                if len(found_specialties) >= 3:
                    ranking_info = {}
                    for specialty in found_specialties:
                        restaurants = specialty_rankings[specialty]
                        ranking_info[specialty] = f"{len(restaurants)} restaurants"
                    
                    self.log_test("GET /api/specialty-rankings", True, 
                                f"Retrieved specialty rankings: {ranking_info}")
                else:
                    self.log_test("GET /api/specialty-rankings", False, 
                                f"Missing expected specialty rankings. Found: {found_specialties}")
            else:
                self.log_test("GET /api/specialty-rankings", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("GET /api/specialty-rankings", False, f"Request failed: {str(e)}")
    
    def test_get_specialty_ranking_pizza(self):
        """Test GET /api/specialty-rankings?specialty=Melhor Pizza - Get pizza specialty ranking"""
        try:
            response = requests.get(f"{API_BASE}/specialty-rankings?specialty=Melhor Pizza", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                specialty = data.get('specialty')
                restaurants = data.get('restaurants', [])
                
                if specialty == "Melhor Pizza" and len(restaurants) > 0:
                    # Verify restaurants have pizza specialties
                    pizza_restaurants = []
                    for restaurant in restaurants:
                        if 'specialties' in restaurant and 'Melhor Pizza' in restaurant['specialties']:
                            pizza_restaurants.append(restaurant['name'])
                    
                    if len(pizza_restaurants) > 0:
                        self.log_test("Specialty ranking - Melhor Pizza", True, 
                                    f"Found {len(pizza_restaurants)} pizza specialists: {pizza_restaurants}")
                    else:
                        self.log_test("Specialty ranking - Melhor Pizza", False, 
                                    "No restaurants with pizza specialty found")
                else:
                    self.log_test("Specialty ranking - Melhor Pizza", False, 
                                f"Invalid response format or no restaurants")
            else:
                self.log_test("Specialty ranking - Melhor Pizza", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Specialty ranking - Melhor Pizza", False, f"Request failed: {str(e)}")
    
    def test_get_specialty_ranking_hamburger(self):
        """Test GET /api/specialty-rankings?specialty=Melhor Hambúrguer - Get hamburger specialty ranking"""
        try:
            response = requests.get(f"{API_BASE}/specialty-rankings?specialty=Melhor Hambúrguer", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                specialty = data.get('specialty')
                restaurants = data.get('restaurants', [])
                
                if specialty == "Melhor Hambúrguer" and len(restaurants) > 0:
                    hamburger_restaurants = [r['name'] for r in restaurants if 
                                           'specialties' in r and 'Melhor Hambúrguer' in r['specialties']]
                    
                    if len(hamburger_restaurants) > 0:
                        self.log_test("Specialty ranking - Melhor Hambúrguer", True, 
                                    f"Found {len(hamburger_restaurants)} hamburger specialists: {hamburger_restaurants}")
                    else:
                        self.log_test("Specialty ranking - Melhor Hambúrguer", False, 
                                    "No restaurants with hamburger specialty found")
                else:
                    self.log_test("Specialty ranking - Melhor Hambúrguer", False, 
                                f"Invalid response format or no restaurants")
            else:
                self.log_test("Specialty ranking - Melhor Hambúrguer", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Specialty ranking - Melhor Hambúrguer", False, f"Request failed: {str(e)}")
    
    def test_get_specialty_ranking_moqueca(self):
        """Test GET /api/specialty-rankings?specialty=Melhor Moqueca - Get moqueca specialty ranking"""
        try:
            response = requests.get(f"{API_BASE}/specialty-rankings?specialty=Melhor Moqueca", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                specialty = data.get('specialty')
                restaurants = data.get('restaurants', [])
                
                if specialty == "Melhor Moqueca" and len(restaurants) > 0:
                    moqueca_restaurants = [r['name'] for r in restaurants if 
                                         'specialties' in r and 'Melhor Moqueca' in r['specialties']]
                    
                    if len(moqueca_restaurants) > 0:
                        self.log_test("Specialty ranking - Melhor Moqueca", True, 
                                    f"Found {len(moqueca_restaurants)} moqueca specialists: {moqueca_restaurants}")
                    else:
                        self.log_test("Specialty ranking - Melhor Moqueca", False, 
                                    "No restaurants with moqueca specialty found")
                else:
                    self.log_test("Specialty ranking - Melhor Moqueca", False, 
                                f"Invalid response format or no restaurants")
            else:
                self.log_test("Specialty ranking - Melhor Moqueca", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("Specialty ranking - Melhor Moqueca", False, f"Request failed: {str(e)}")
    
    def test_post_contact_form(self):
        """Test POST /api/contact - Test contact form submission"""
        try:
            contact_data = {
                "name": "João Silva",
                "email": "joao.silva@email.com",
                "subject": "Sugestão de novo restaurante",
                "message": "Gostaria de sugerir a inclusão do Restaurante XYZ no ranking de Vila Velha. Eles têm uma excelente moqueca capixaba!"
            }
            
            response = requests.post(f"{API_BASE}/contact", 
                                   json=contact_data, 
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            
            if response.status_code == 200:
                result = response.json()
                
                if result.get('success') and 'message' in result:
                    self.log_test("POST /api/contact", True, 
                                f"Contact form submitted successfully: {result['message']}")
                else:
                    self.log_test("POST /api/contact", False, 
                                "Contact form response missing success or message")
            else:
                self.log_test("POST /api/contact", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("POST /api/contact", False, f"Request failed: {str(e)}")
    
    def test_post_review(self):
        """Test POST /api/reviews - Create new review"""
        try:
            # First get a restaurant ID
            response = requests.get(f"{API_BASE}/restaurants", timeout=10)
            if response.status_code == 200:
                restaurants = response.json().get('restaurants', [])
                if len(restaurants) > 0:
                    restaurant_id = restaurants[0]['id']
                    
                    # Create a test review
                    review_data = {
                        "restaurantId": restaurant_id,
                        "rating": 5,
                        "comment": "Excelente comida e atendimento! Recomendo muito este restaurante de Vila Velha.",
                        "userName": "Maria Silva"
                    }
                    
                    review_response = requests.post(f"{API_BASE}/reviews", 
                                                  json=review_data, 
                                                  headers={'Content-Type': 'application/json'},
                                                  timeout=10)
                    
                    if review_response.status_code == 200:
                        review_result = review_response.json()
                        
                        if review_result.get('success') and 'review' in review_result:
                            review = review_result['review']
                            if (review['restaurantId'] == restaurant_id and 
                                review['rating'] == 5 and 
                                review['userName'] == "Maria Silva"):
                                self.log_test("POST /api/reviews", True, 
                                            "Review created successfully with correct data")
                            else:
                                self.log_test("POST /api/reviews", False, 
                                            "Review created but data doesn't match")
                        else:
                            self.log_test("POST /api/reviews", False, 
                                        "Review response missing success or review data")
                    else:
                        self.log_test("POST /api/reviews", False, 
                                    f"HTTP {review_response.status_code}: {review_response.text}")
                else:
                    self.log_test("POST /api/reviews", False, 
                                "No restaurants available to test review creation")
            else:
                self.log_test("POST /api/reviews", False, 
                            "Could not fetch restaurants for review testing")
                
        except Exception as e:
            self.log_test("POST /api/reviews", False, f"Request failed: {str(e)}")
    
    def test_invalid_endpoint(self):
        """Test invalid endpoint handling"""
        try:
            response = requests.get(f"{API_BASE}/invalid-endpoint", timeout=10)
            
            if response.status_code == 404:
                data = response.json()
                if 'message' in data or 'error' in data:
                    self.log_test("Invalid endpoint handling", True, 
                                "Correctly returns 404 for invalid endpoints")
                else:
                    self.log_test("Invalid endpoint handling", False, 
                                "404 returned but no error message")
            else:
                self.log_test("Invalid endpoint handling", False, 
                            f"Expected 404, got HTTP {response.status_code}")
                
        except Exception as e:
            self.log_test("Invalid endpoint handling", False, f"Request failed: {str(e)}")
    
    def run_all_tests(self):
        """Run all backend tests for expanded Top iFood Vila Velha platform"""
        print("🚀 Starting Top iFood Vila Velha Backend API Tests - EXPANDED VERSION")
        print(f"🌐 Testing against: {API_BASE}")
        print("🏪 Testing 15 REAL restaurants from Vila Velha, ES")
        print("=" * 70)
        
        # Core functionality tests
        print("\n📋 CORE RESTAURANT ENDPOINTS:")
        self.test_get_all_restaurants()
        self.test_filter_by_category()
        self.test_sort_by_rating()
        self.test_sort_by_delivery_time()
        self.test_sort_by_delivery_fee()
        self.test_sort_by_orders()
        
        # Rankings tests
        print("\n🏆 RANKING ENDPOINTS:")
        self.test_get_rankings()
        self.test_rankings_filtered_by_category()
        
        # Restaurant details tests
        print("\n🔍 RESTAURANT DETAILS:")
        self.test_get_restaurant_details()
        self.test_get_restaurant_not_found()
        
        # Categories and specialties tests
        print("\n📂 CATEGORIES & SPECIALTIES:")
        self.test_get_categories()
        self.test_get_specialties()
        
        # NEW: Specialty rankings tests
        print("\n⭐ SPECIALTY RANKINGS:")
        self.test_get_specialty_rankings_all()
        self.test_get_specialty_ranking_pizza()
        self.test_get_specialty_ranking_hamburger()
        self.test_get_specialty_ranking_moqueca()
        
        # Review and contact system tests
        print("\n💬 INTERACTION ENDPOINTS:")
        self.test_post_review()
        self.test_post_contact_form()
        
        # Error handling test
        print("\n🚨 ERROR HANDLING:")
        self.test_invalid_endpoint()
        
        # Print summary
        print("=" * 70)
        print(f"📊 COMPREHENSIVE TEST SUMMARY")
        print(f"Total Tests: {self.total_tests}")
        print(f"Passed: {self.passed_tests}")
        print(f"Failed: {self.total_tests - self.passed_tests}")
        print(f"Success Rate: {(self.passed_tests/self.total_tests)*100:.1f}%")
        
        if self.passed_tests == self.total_tests:
            print("🎉 ALL TESTS PASSED! Expanded Backend API with real Vila Velha restaurants is working correctly.")
            return True
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return False

if __name__ == "__main__":
    tester = TopiFoodVVBackendTester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)