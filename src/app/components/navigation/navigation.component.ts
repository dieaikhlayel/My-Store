import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-navigation',                // HTML tag for this component
  templateUrl: './navigation.component.html', // Path to the template file
  styleUrls: ['./navigation.component.css']   // Path to the component-specific styles
})
export class NavigationComponent implements OnInit {

  constructor() { } // Default constructor, can be used for dependency injection if needed

  // Lifecycle hook: runs after component is initialized
  ngOnInit(): void {
    // Currently empty, can be used to initialize component data in the future
  }

}
