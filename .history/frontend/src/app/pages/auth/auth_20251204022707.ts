import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css'],
})
export class AuthComponent {
  constructor(private authService: AuthService, private router: Router) {}

  // Mode signal for switching between login and register
  mode = signal<'login' | 'register'>('login');

  // CAPTCHA DATA
  captchaId: string = '';
  captchaImage: string = '';
  captchaInput: string = '';
  isCaptchaValidated = signal<boolean>(false);

  // LOGIN DATA
  loginData = {
    username: '',
    password: '',
  };
  showLoginPassword = false;

  // REGISTER DATA
  registerData = {
    name: '',
    username: '',
    password: '',
  };
  showRegisterPassword = false;

  // Switch mode
  switchMode(newMode: 'login' | 'register') {
    this.mode.set(newMode);
    this.resetCaptcha();
  }

  // Toggle password visibility
  toggleLoginPassword() {
    this.showLoginPassword = !this.showLoginPassword;
  }

  toggleRegisterPassword() {
    this.showRegisterPassword = !this.showRegisterPassword;
  }

  // Generate Captcha
  generateCaptcha() {
    this.authService.generateCaptcha().subscribe(
      (res) => {
        this.captchaId = res.captchaId;
        this.captchaImage = `data:image/png;base64,${res.imageBase64}`;
        this.captchaInput = '';
        this.isCaptchaValidated.set(false);
      },
      (err) => alert('Error generating captcha: ' + err.message)
    );
  }

  // Validate Captcha
  validateCaptcha() {
    if (!this.captchaInput) {
      alert('Please enter the captcha text');
      return;
    }

    console.log('Validating captcha...', this.captchaId, this.captchaInput);
    this.authService.validateCaptcha(this.captchaId, this.captchaInput).subscribe(
      (res) => {
        console.log('Validation response:', res);
        if (res.success) {
          this.isCaptchaValidated.set(true);
          console.log('isCaptchaValidated set to:', this.isCaptchaValidated());
          alert('Captcha validated successfully! Password field should appear now.');
        } else {
          alert('Invalid captcha. Please try again.');
          this.generateCaptcha();
        }
      },
      (err) => {
        console.error('Validation error:', err);
        alert('Error validating captcha: ' + err.message);
        this.generateCaptcha();
      }
    );
  }

  // Reset Captcha
  resetCaptcha() {
    this.captchaId = '';
    this.captchaImage = '';
    this.captchaInput = '';
    this.isCaptchaValidated.set(false);
  }

  // Handle Login
  handleLogin() {
    if (!this.isCaptchaValidated()) {
      alert('Please validate the captcha first');
      return;
    }

    const body = {
      username: this.loginData.username,
      password: this.loginData.password,
    };

    this.authService.login(body).subscribe(
      (res) => {
        if (res.success) {
          localStorage.setItem('username', this.loginData.username);
          localStorage.setItem('loggedIn', 'true');
          this.router.navigate(['/dashboard']);
        } else {
          alert(res.message || 'Invalid Username or Password');
        }
      },
      (err) => alert('Login Error: ' + (err.error?.message || 'Server error'))
    );
  }

  // Handle Register
  handleRegister() {
    const body = {
      name: this.registerData.name,
      username: this.registerData.username,
      password: this.registerData.password,
    };

    this.authService.register(body).subscribe(
      (res) => {
        if (res.success) {
          alert('User Registered Successfully! You can now login.');
          this.switchMode('login');
        } else {
          alert(res.message || 'Registration failed');
        }
      },
      (err) => alert('Registration Error: ' + (err.error?.message || 'Server error'))
    );
  }
}
