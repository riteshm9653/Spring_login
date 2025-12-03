import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css']
})
export class AuthComponent {

  // Tab switch
  isLogin = true;

  // LOGIN
  loginUsername = '';
  loginPassword = '';
  captchaImage: any = null;
  captchaId = '';
  captchaInput = '';
  passwordVisible = false;

  // REGISTER
  regUsername = '';
  regPassword = '';
  regEmail = '';

  constructor(private api: ApiService, private router: Router) {}

  switchToLogin() {
    this.isLogin = true;
    this.passwordVisible = false;
  }

  switchToRegister() {
    this.isLogin = false;
  }

  // Load Captcha
  getCaptcha() {
    this.api.generateCaptcha().subscribe((res: any) => {
      this.captchaId = res.captchaId;
      this.captchaImage = 'data:image/png;base64,' + res.image;
    });
  }

  validateCaptcha() {
    const body = {
      captchaId: this.captchaId,
      captchaText: this.captchaInput
    };

    this.api.validateCaptcha(body).subscribe((res: any) => {
      if (res.valid) {
        this.passwordVisible = true;
      } else {
        alert('❌ Invalid Captcha');
      }
    });
  }

  login() {
    const body = {
      username: this.loginUsername,
      password: this.loginPassword
    };

    this.api.login(body).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => alert('❌ Wrong credentials')
    });
  }

  register() {
    const body = {
      username: this.regUsername,
      email: this.regEmail,
      password: this.regPassword
    };

    this.api.register(body).subscribe({
      next: () => {
        alert('✔ Registered Successfully!');
        this.switchToLogin();
      },
      error: () => alert('❌ Something went wrong!')
    });
  }
}
