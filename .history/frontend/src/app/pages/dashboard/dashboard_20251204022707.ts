import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  username: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.username = localStorage.getItem('username') || 'Guest';
    
    // Redirect if not logged in
    if (!localStorage.getItem('loggedIn')) {
      this.router.navigate(['/auth']);
    }
  }

  logout() {
    localStorage.removeItem('username');
    localStorage.removeItem('loggedIn');
    this.router.navigate(['/auth']);
  }
}
