import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css'],
})
export class AuthComponent {
  mode = signal<'login' | 'register'>('login'); // default: login

  switchMode(selected: 'login' | 'register') {
    this.mode.set(selected);
  }

  loginData = { email: '', password: '' };
  registerData = { name: '', email: '', password: '' };

  handleLogin() {
    console.log('Login Data:', this.loginData);
  }

  handleRegister() {
    console.log('Register Data:', this.registerData);
  }
}
