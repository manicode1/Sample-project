import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:5097/api/Users';

  constructor(private http: HttpClient) {}

  
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, {
      headers: this.getHeaders()
    });
  }

  
  updateEmail(userId: string, email: string): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/${userId}/email`,
      JSON.stringify(email),
      { headers: this.getHeaders() }
    );
  }

  
  deleteUser(userId: string): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/${userId}`,
      { headers: this.getHeaders() }
    );
  }

  
  logout(): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/logout`,
      {},
      { headers: this.getHeaders() }
    );
  }
}
