import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css'],
})
export class AuthComponent {
  constructor(private authService: AuthService) {}

  isLogin = true;
  captchaId: string = '';
  captchaImage: string | null = null;

  // LOGIN DATA
  loginUsername = '';
  loginPassword = '';
  captchaInput = '';
  passwordVisible = false;

  // REGISTER DATA
  regUsername = '';
  regEmail = '';
  regPassword = '';

  // Switch
  switchToLogin() {
    this.isLogin = true;
  }
  switchToRegister() {
    this.isLogin = false;
  }

  // 1️⃣ Generate Captcha (Backend Integration)
  getCaptcha() {
    this.authService.generateCaptcha().subscribe((res) => {
      this.captchaId = res.captchaId;
      this.captchaImage = `data:image/png;base64,${res.image}`;
    });
  }

  // 2️⃣ Validate Captcha
  validateCaptcha() {
    this.authService.validateCaptcha(this.captchaId, this.captchaInput).subscribe(
      (res) => {
        if (res.valid) {
          this.passwordVisible = true;
          alert('Captcha Valid!');
        } else {
          this.passwordVisible = false;
          alert('Invalid Captcha!');
        }
      },
      () => alert('Captcha Error')
    );
  }

  // 3️⃣ Login User
  login() {
    const body = {
      username: this.loginUsername,
      password: this.loginPassword,
    };

    this.authService.login(body).subscribe(
      () => alert('Login Successful! Redirecting...'),
      () => alert('Invalid Username or Password')
    );
  }

  // 4️⃣ Register User
  register() {
    const body = {
      username: this.regUsername,
      email: this.regEmail,
      password: this.regPassword,
    };

    this.authService.register(body).subscribe(
      () => alert('User Registered Successfully'),
      () => alert('Error: Username may already exist.')
    );
  }
}
