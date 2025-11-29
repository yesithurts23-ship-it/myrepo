import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  selectedRole: string = 'visitor';
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  login() {
    if (!this.email || !this.password) {
      alert("Please enter email & password");
      return;
    }

    // ROLE-BASED REDIRECTION
    switch (this.selectedRole) {
      case 'admin':
        this.router.navigate(['/admin']);
        break;

      case 'artist':
        this.router.navigate(['/artist']);
        break;

      case 'curator':
        this.router.navigate(['/curator']);
        break;

      case 'visitor':
        this.router.navigate(['/visitor']);
        break;
    }
  }
}
