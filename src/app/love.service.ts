import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LoveService {
  private apiUrl = 'https://lovecalculator-api-k5if.onrender.com/love_results';

  constructor(private http: HttpClient) {}

  saveLoveResult(data: any) {
    return this.http.post(this.apiUrl, {
      love_result: data
    });
  }
}
