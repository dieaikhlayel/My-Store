import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductItemComponent } from './product-item.component';

// Grouping all tests related to ProductItemComponent
describe('ProductItemComponent', () => {
  let component: ProductItemComponent;                 // Will hold an instance of the component
  let fixture: ComponentFixture<ProductItemComponent>; // Fixture to access template and component

  // Before each test, configure the testing module and create the component instance
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductItemComponent], // Declare the component to be tested
    }).compileComponents(); // Compile the component's template and CSS

    // Create the component instance
    fixture = TestBed.createComponent(ProductItemComponent);
    component = fixture.componentInstance;

    // Trigger initial change detection so template bindings update
    fixture.detectChanges();
  });

  // Test 1: Verify that the component is created successfully
  it('should create', () => {
    expect(component).toBeTruthy(); // Component instance should exist
  });
});
