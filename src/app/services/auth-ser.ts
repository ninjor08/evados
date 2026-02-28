import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../environments/environment';

type StoredUser = { username: string; password: string };

@Injectable({
  providedIn: 'root',
})
export class AuthSer {
  private readonly usersUrl = `${environment.firebaseDbUrl}/users.json`;

  constructor(private router: Router, private http: HttpClient) {}

  /**
   * Registro (POST) en Firebase Realtime Database.
   * Nota académica: se guarda { username, password } para simular persistencia.
   */
  register(username: string, password: string): Observable<unknown> {
    const user: StoredUser = { username, password };
    return this.http.post(this.usersUrl, user).pipe(
      tap(() => {
        // Opcional: guardar último usuario registrado localmente (no es requerido)
        localStorage.setItem('user', JSON.stringify(user));
      })
    );
  }

  /**
   * Login: consulta usuarios almacenados en Firebase (GET) y valida credenciales.
   * Si coincide, marca sesión en localStorage para el guard/navbar.
   */
  login(username: string, password: string): Observable<boolean> {
    return this.http.get<Record<string, StoredUser> | null>(this.usersUrl).pipe(
      map((data) => {
        const users = Object.values(data ?? {});
        return users.some((u) => u.username === username && u.password === password);
      }),
      tap((success) => {
        if (success) {
          localStorage.setItem('auth', 'true');
        }
      })
    );
  }

  isLogged(): boolean {
    return localStorage.getItem('auth') === 'true';
  }

  logout() {
    localStorage.removeItem('auth');
    this.router.navigate(['']);
  }
}
