import { Component, signal } from '@angular/core';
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

  // Mode signal for switching between login and register
  mode = signal<'login' | 'register'>('login');

  // LOGIN DATA
  loginData = {
    email: '',
    password: '',
  };

  // REGISTER DATA
  registerData = {
    name: '',
    email: '',
    password: '',
  };

  // Switch mode
  switchMode(newMode: 'login' | 'register') {
    this.mode.set(newMode);
  }

  // Handle Login
  handleLogin() {
    const body = {
      username: this.loginData.email,
      password: this.loginData.password,
    };

    this.authService.login(body).subscribe(
      (res) => {
        if (res.success) {
          alert('Login Successful! Redirecting...');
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
      username: this.registerData.email,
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
