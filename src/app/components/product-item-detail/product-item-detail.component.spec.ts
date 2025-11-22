import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductItemDetailComponent } from './product-item-detail.component';

// Grouping all tests related to ProductItemDetailComponent
describe('ProductItemDetailComponent', () => {
  let component: ProductItemDetailComponent;                 // Will hold an instance of the component
  let fixture: ComponentFixture<ProductItemDetailComponent>; // Fixture to access template and component

  // Before each test, configure the testing module and create the component instance
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductItemDetailComponent], // Declare the component to be tested
    }).compileComponents(); // Compile the component's template and CSS

    // Create the component instance
    fixture = TestBed.createComponent(ProductItemDetailComponent);
    component = fixture.componentInstance;

    // Trigger initial change detection so template bindings update
    fixture.detectChanges();
  });

  // Test 1: Verify that the component is created successfully
  it('should create', () => {
    expect(component).toBeTruthy(); // Component instance should exist
  });
});
