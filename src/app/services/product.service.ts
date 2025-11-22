import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root', // Make this service available throughout the app
})
export class ProductService {
  // Path to the local JSON file containing product data
  data = '../../assets/data.json';

  constructor(private http: HttpClient) {} // Inject HttpClient to make HTTP requests

  /**
   * Fetch the list of products from the JSON file
   * Returns an Observable so components can subscribe to it
   */
  getProducts(): Observable<[]> {
    return this.http.get<[]>(this.data); // Make GET request to fetch product data
  }
}
