import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';

// Grouping all tests related to CartService
describe('CartService', () => {
  let service: CartService; // Will hold an instance of the service

  // Before each test, set up the testing environment and inject the service
  beforeEach(() => {
    TestBed.configureTestingModule({}); // No additional module dependencies needed
    service = TestBed.inject(CartService); // Get an instance of CartService
  });

  // Test 1: Verify that the service can be created successfully
  it('should be created', () => {
    expect(service).toBeTruthy(); // The service instance should exist
  });

});
