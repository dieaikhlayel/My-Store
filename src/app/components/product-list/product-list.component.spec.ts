import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductListComponent } from './product-list.component';

// Grouping all tests related to ProductListComponent
describe('ProductListComponent', () => {
  let component: ProductListComponent;                 // Will hold an instance of the component
  let fixture: ComponentFixture<ProductListComponent>; // Fixture to access template and component

  // Before each test, configure the testing module and create the component instance
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductListComponent], // Declare the component to be tested
    }).compileComponents(); // Compile the component's template and CSS

    // Create the component instance
    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;

    // Trigger initial change detection so template bindings update
    fixture.detectChanges();
  });

  // Test 1: Verify that the component is created successfully
  it('should create', () => {
    expect(component).toBeTruthy(); // Component instance should exist
  });
});
