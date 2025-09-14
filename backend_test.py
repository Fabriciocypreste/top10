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
                
                expected_categories = ['Italiana', 'Frutos do Mar', 'Hamburgueria', 'Japonesa', 
                                     'Pizza', 'Açaí e Vitaminas']
                found_categories = [cat for cat in expected_categories if cat in categories]
                
                if len(found_categories) >= 6:
                    self.log_test("GET /api/categories", True, 
                                f"Retrieved {len(categories)} categories: {categories}")
                else:
                    self.log_test("GET /api/categories", False, 
                                f"Missing expected categories. Found: {found_categories}")
            else:
                self.log_test("GET /api/categories", False, 
                            f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_test("GET /api/categories", False, f"Request failed: {str(e)}")
    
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
        """Run all backend tests"""
        print("🚀 Starting Top iFood Vila Velha Backend API Tests")
        print(f"🌐 Testing against: {API_BASE}")
        print("=" * 60)
        
        # Core functionality tests
        self.test_get_all_restaurants()
        self.test_filter_by_category()
        self.test_sort_by_rating()
        self.test_sort_by_delivery_time()
        self.test_sort_by_delivery_fee()
        self.test_sort_by_orders()
        
        # Rankings tests
        self.test_get_rankings()
        self.test_rankings_filtered_by_category()
        
        # Restaurant details tests
        self.test_get_restaurant_details()
        self.test_get_restaurant_not_found()
        
        # Categories test
        self.test_get_categories()
        
        # Review system test
        self.test_post_review()
        
        # Error handling test
        self.test_invalid_endpoint()
        
        # Print summary
        print("=" * 60)
        print(f"📊 TEST SUMMARY")
        print(f"Total Tests: {self.total_tests}")
        print(f"Passed: {self.passed_tests}")
        print(f"Failed: {self.total_tests - self.passed_tests}")
        print(f"Success Rate: {(self.passed_tests/self.total_tests)*100:.1f}%")
        
        if self.passed_tests == self.total_tests:
            print("🎉 ALL TESTS PASSED! Backend API is working correctly.")
            return True
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return False

if __name__ == "__main__":
    tester = TopiFoodVVBackendTester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)