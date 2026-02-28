import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthSer } from '../../services/auth-ser';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  isLogged = false;

  constructor(public auth: AuthSer) {}

  ngOnInit() {
    this.isLogged = this.auth.isLogged();
  }

  logout() {
    this.auth.logout();
  }
}
