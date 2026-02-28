import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthSer } from '../../services/auth-ser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';

  constructor(private auth: AuthSer, private router: Router) {}

  login() {
    this.auth.login(this.username, this.password).subscribe({
      next: (success) => {
        if (success) {
          this.router.navigate(['/staff']);
        } else {
          alert('Credenciales incorrectas');
        }
      },
      error: () => {
        alert('Error al iniciar sesión (verifique conexión / reglas de Firebase).');
      },
    });
  }
}
