import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';

// Grouping all tests for AppComponent
describe('AppComponent', () => {

  // Before each test, we set up the Angular testing module
  // This configures the component and any dependencies it needs
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule // Include router testing so components using routing won't break
      ],
      declarations: [
        AppComponent // Declare the component we're testing
      ],
    }).compileComponents(); // Compile the template and styles
  });

  // Test 1: Make sure the app component is created successfully
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance; // Get the instance of the component
    expect(app).toBeTruthy(); // The component should exist
  });

  // Test 2: Check if the component has the correct title property
  it(`should have as title 'my-store'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('my-store'); // The title should match our expected value
  });

  // Test 3: Verify that the title is actually rendered in the template
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges(); // Trigger change detection to update the template
    const compiled = fixture.nativeElement as HTMLElement; // Get the DOM element
    expect(compiled.querySelector('.content span')?.textContent)
      .toContain('my-store app is running!'); // Check that the title text appears
  });

});
