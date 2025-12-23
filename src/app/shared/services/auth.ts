import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  constructor(private http: HttpClient) {}
  baseURL = 'http://localhost:5097/api';

  createUser(formData: any) {
   return this.http.post(this.baseURL + '/signup', formData);
  
}

  signin(formData: any) {
   return this.http.post(this.baseURL + '/signin', formData);
  
}
}
