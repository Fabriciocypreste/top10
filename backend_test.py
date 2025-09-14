#!/usr/bin/env python3
"""
Backend API Testing for Top iFood Vila Velha CMS
Testing authentication API and existing APIs for regressions
"""

import requests
import json
import sys
from typing import Dict, Any

# Base URL from environment
BASE_URL = "https://toprank-portal.preview.emergentagent.com/api"

class BackendTester:
    def __init__(self):
        self.results = []
        self.session = requests.Session()
        self.session.headers.update({
            'Content-Type': 'application/json',
            'User-Agent': 'Backend-Tester/1.0'
        })

    def log_result(self, test_name: str, success: bool, message: str, details: Dict[Any, Any] = None):
        """Log test result"""
        result = {
            'test': test_name,
            'success': success,
            'message': message,
            'details': details or {}
        }
        self.results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {test_name}: {message}")
        if details and not success:
            print(f"   Details: {details}")

    def test_auth_login_valid_admin(self):
        """Test authentication with valid admin credentials"""
        try:
            payload = {
                "username": "admin",
                "password": "admin123",
                "userType": "admin"
            }
            
            response = self.session.post(f"{BASE_URL}/auth/login", json=payload)
            
            if response.status_code == 200:
                data = response.json()
                if 'token' in data and 'user' in data and data['user']['userType'] == 'admin':
                    self.log_result(
                        "Auth Login - Valid Admin",
                        True,
                        "Admin login successful with token and user data",
                        {"status_code": response.status_code, "has_token": 'token' in data}
                    )
                    return data['token']
                else:
                    self.log_result(
                        "Auth Login - Valid Admin",
                        False,
                        "Response missing token or user data",
                        {"status_code": response.status_code, "response": data}
                    )
            else:
                self.log_result(
                    "Auth Login - Valid Admin",
                    False,
                    f"Unexpected status code: {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
        except Exception as e:
            self.log_result(
                "Auth Login - Valid Admin",
                False,
                f"Request failed: {str(e)}",
                {"error": str(e)}
            )
        return None

    def test_auth_login_valid_collaborator(self):
        """Test authentication with valid collaborator credentials"""
        try:
            payload = {
                "username": "colaborador",
                "password": "colab123",
                "userType": "collaborator"
            }
            
            response = self.session.post(f"{BASE_URL}/auth/login", json=payload)
            
            if response.status_code == 200:
                data = response.json()
                if 'token' in data and 'user' in data and data['user']['userType'] == 'collaborator':
                    self.log_result(
                        "Auth Login - Valid Collaborator",
                        True,
                        "Collaborator login successful with token and user data",
                        {"status_code": response.status_code, "has_token": 'token' in data}
                    )
                    return data['token']
                else:
                    self.log_result(
                        "Auth Login - Valid Collaborator",
                        False,
                        "Response missing token or user data",
                        {"status_code": response.status_code, "response": data}
                    )
            else:
                self.log_result(
                    "Auth Login - Valid Collaborator",
                    False,
                    f"Unexpected status code: {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
        except Exception as e:
            self.log_result(
                "Auth Login - Valid Collaborator",
                False,
                f"Request failed: {str(e)}",
                {"error": str(e)}
            )
        return None

    def test_auth_login_invalid_credentials(self):
        """Test authentication with invalid credentials"""
        test_cases = [
            {
                "name": "Wrong Password",
                "payload": {"username": "admin", "password": "wrongpass", "userType": "admin"}
            },
            {
                "name": "Wrong Username",
                "payload": {"username": "wronguser", "password": "admin123", "userType": "admin"}
            },
            {
                "name": "Wrong User Type",
                "payload": {"username": "admin", "password": "admin123", "userType": "collaborator"}
            },
            {
                "name": "Missing Fields",
                "payload": {"username": "admin", "password": "admin123"}
            }
        ]
        
        for case in test_cases:
            try:
                response = self.session.post(f"{BASE_URL}/auth/login", json=case["payload"])
                
                if response.status_code in [400, 401]:
                    self.log_result(
                        f"Auth Login - Invalid ({case['name']})",
                        True,
                        f"Correctly rejected with status {response.status_code}",
                        {"status_code": response.status_code}
                    )
                else:
                    self.log_result(
                        f"Auth Login - Invalid ({case['name']})",
                        False,
                        f"Should have been rejected but got status {response.status_code}",
                        {"status_code": response.status_code, "response": response.text}
                    )
            except Exception as e:
                self.log_result(
                    f"Auth Login - Invalid ({case['name']})",
                    False,
                    f"Request failed: {str(e)}",
                    {"error": str(e)}
                )

    def test_auth_login_get_method(self):
        """Test GET method on login endpoint (should return 405)"""
        try:
            response = self.session.get(f"{BASE_URL}/auth/login")
            
            if response.status_code == 405:
                self.log_result(
                    "Auth Login - GET Method",
                    True,
                    "Correctly returns 405 Method Not Allowed for GET",
                    {"status_code": response.status_code}
                )
            else:
                self.log_result(
                    "Auth Login - GET Method",
                    False,
                    f"Expected 405 but got {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
        except Exception as e:
            self.log_result(
                "Auth Login - GET Method",
                False,
                f"Request failed: {str(e)}",
                {"error": str(e)}
            )

    def test_existing_api_restaurants(self):
        """Test existing restaurants API"""
        try:
            response = self.session.get(f"{BASE_URL}/restaurants")
            
            if response.status_code == 200:
                data = response.json()
                if 'restaurants' in data and isinstance(data['restaurants'], list) and len(data['restaurants']) > 0:
                    self.log_result(
                        "Existing API - Restaurants",
                        True,
                        f"Successfully returned {len(data['restaurants'])} restaurants",
                        {"status_code": response.status_code, "count": len(data['restaurants'])}
                    )
                else:
                    self.log_result(
                        "Existing API - Restaurants",
                        False,
                        "Response missing restaurants array or empty",
                        {"status_code": response.status_code, "response": data}
                    )
            else:
                self.log_result(
                    "Existing API - Restaurants",
                    False,
                    f"Unexpected status code: {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
        except Exception as e:
            self.log_result(
                "Existing API - Restaurants",
                False,
                f"Request failed: {str(e)}",
                {"error": str(e)}
            )

    def test_existing_api_rankings(self):
        """Test existing rankings API"""
        try:
            response = self.session.get(f"{BASE_URL}/rankings")
            
            if response.status_code == 200:
                data = response.json()
                expected_keys = ['topRated', 'fastestDelivery', 'bestValue', 'mostPopular']
                if all(key in data for key in expected_keys):
                    self.log_result(
                        "Existing API - Rankings",
                        True,
                        "Successfully returned all ranking categories",
                        {"status_code": response.status_code, "categories": list(data.keys())}
                    )
                else:
                    self.log_result(
                        "Existing API - Rankings",
                        False,
                        "Response missing expected ranking categories",
                        {"status_code": response.status_code, "response": data}
                    )
            else:
                self.log_result(
                    "Existing API - Rankings",
                    False,
                    f"Unexpected status code: {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
        except Exception as e:
            self.log_result(
                "Existing API - Rankings",
                False,
                f"Request failed: {str(e)}",
                {"error": str(e)}
            )

    def test_existing_api_specialties(self):
        """Test existing specialties API"""
        try:
            response = self.session.get(f"{BASE_URL}/specialties")
            
            if response.status_code == 200:
                data = response.json()
                if 'specialties' in data and isinstance(data['specialties'], list):
                    self.log_result(
                        "Existing API - Specialties",
                        True,
                        f"Successfully returned {len(data['specialties'])} specialty categories",
                        {"status_code": response.status_code, "count": len(data['specialties'])}
                    )
                else:
                    self.log_result(
                        "Existing API - Specialties",
                        False,
                        "Response missing specialties array",
                        {"status_code": response.status_code, "response": data}
                    )
            else:
                self.log_result(
                    "Existing API - Specialties",
                    False,
                    f"Unexpected status code: {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
        except Exception as e:
            self.log_result(
                "Existing API - Specialties",
                False,
                f"Request failed: {str(e)}",
                {"error": str(e)}
            )

    def test_existing_api_categories(self):
        """Test existing categories API"""
        try:
            response = self.session.get(f"{BASE_URL}/categories")
            
            if response.status_code == 200:
                data = response.json()
                if 'categories' in data and isinstance(data['categories'], list):
                    self.log_result(
                        "Existing API - Categories",
                        True,
                        f"Successfully returned {len(data['categories'])} categories",
                        {"status_code": response.status_code, "count": len(data['categories'])}
                    )
                else:
                    self.log_result(
                        "Existing API - Categories",
                        False,
                        "Response missing categories array",
                        {"status_code": response.status_code, "response": data}
                    )
            else:
                self.log_result(
                    "Existing API - Categories",
                    False,
                    f"Unexpected status code: {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
        except Exception as e:
            self.log_result(
                "Existing API - Categories",
                False,
                f"Request failed: {str(e)}",
                {"error": str(e)}
            )

    def test_existing_api_special_rankings(self):
        """Test existing special-rankings API"""
        try:
            response = self.session.get(f"{BASE_URL}/special-rankings")
            
            if response.status_code == 200:
                data = response.json()
                if 'specialRankings' in data:
                    self.log_result(
                        "Existing API - Special Rankings",
                        True,
                        "Successfully returned special rankings data",
                        {"status_code": response.status_code, "keys": list(data.keys())}
                    )
                else:
                    self.log_result(
                        "Existing API - Special Rankings",
                        False,
                        "Response missing specialRankings data",
                        {"status_code": response.status_code, "response": data}
                    )
            else:
                self.log_result(
                    "Existing API - Special Rankings",
                    False,
                    f"Unexpected status code: {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
        except Exception as e:
            self.log_result(
                "Existing API - Special Rankings",
                False,
                f"Request failed: {str(e)}",
                {"error": str(e)}
            )

    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Backend API Tests for Top iFood Vila Velha CMS")
        print("=" * 60)
        
        # Test authentication API
        print("\n📋 Testing Authentication API...")
        self.test_auth_login_valid_admin()
        self.test_auth_login_valid_collaborator()
        self.test_auth_login_invalid_credentials()
        self.test_auth_login_get_method()
        
        # Test existing APIs
        print("\n📋 Testing Existing APIs...")
        self.test_existing_api_restaurants()
        self.test_existing_api_rankings()
        self.test_existing_api_specialties()
        self.test_existing_api_categories()
        self.test_existing_api_special_rankings()
        
        # Summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.results)
        passed_tests = sum(1 for r in self.results if r['success'])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"✅ Passed: {passed_tests}")
        print(f"❌ Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if failed_tests > 0:
            print("\n❌ FAILED TESTS:")
            for result in self.results:
                if not result['success']:
                    print(f"  - {result['test']}: {result['message']}")
        
        return failed_tests == 0

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)