import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartComponent } from './cart.component';

// Grouping all tests related to CartComponent
describe('CartComponent', () => {
  let component: CartComponent; // Will hold an instance of the component
  let fixture: ComponentFixture<CartComponent>; // Fixture to access template and component

  // Before each test, configure the testing module and create the component instance
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CartComponent], // Declare the component to be tested
    }).compileComponents(); // Compile the component's template and CSS

    // Create the component instance
    fixture = TestBed.createComponent(CartComponent);
    component = fixture.componentInstance;
    
    // Trigger initial change detection so bindings update
    fixture.detectChanges();
  });

  // Test 1: Verify that the component is created successfully
  it('should create', () => {
    expect(component).toBeTruthy(); // Component instance should exist
  });
});
