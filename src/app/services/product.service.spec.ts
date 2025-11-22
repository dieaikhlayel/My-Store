import { TestBed } from '@angular/core/testing';
import { ProductService } from './product.service';

// Grouping all tests related to ProductService
describe('ProductService', () => {
  let service: ProductService; // Will hold an instance of the service

  // Before each test, set up the testing environment and inject the service
  beforeEach(() => {
    TestBed.configureTestingModule({}); // No module dependencies needed for this service
    service = TestBed.inject(ProductService); // Get an instance of ProductService
  });

  // Test 1: Verify that the service can be created successfully
  it('should be created', () => {
    expect(service).toBeTruthy(); // The service instance should exist
  });

});
