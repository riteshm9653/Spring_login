import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private BASE_URL = 'http://localhost:9090/api';

  constructor(private http: HttpClient) {}

  // 1. Generate Captcha
  generateCaptcha(): Observable<any> {
    return this.http.get(`${this.BASE_URL}/generate-captcha`);
  }

  // 2. Validate Captcha
  validateCaptcha(captchaId: string, captchaText: string): Observable<any> {
    return this.http.post(`${this.BASE_URL}/validate-captcha`, {
      captchaId: captchaId,
      captchaText: captchaText,
    });
  }

  // 3. Register new user
  register(body: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/register`, body);
  }

  // 4. Login user
  login(body: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/login`, body);
  }
}
