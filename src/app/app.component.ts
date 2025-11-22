import { Component } from '@angular/core';

// The root component of the application
// This is the main entry point for the app's UI
@Component({
  selector: 'app-root',           // The HTML tag used to insert this component
  templateUrl: './app.component.html', // The template file for this component
  styleUrls: ['./app.component.css']   // The styles specific to this component
})
export class AppComponent {
  // The title property will be used in the template to display the app name
  title = 'my-store';
}
