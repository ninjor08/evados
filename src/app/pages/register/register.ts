import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthSer } from '../../services/auth-ser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  username = '';
  password = '';

  constructor(private auth: AuthSer, private router: Router) {}

  register() {
    this.auth.register(this.username, this.password).subscribe({
      next: () => {
        alert('Usuario registrado correctamente');
        this.router.navigate(['']); // vuelve al login
      },
      error: () => {
        alert('Error registrando (verifique conexión / reglas de Firebase).');
      },
    });
  }
}
