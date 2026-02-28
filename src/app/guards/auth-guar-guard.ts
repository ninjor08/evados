import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthSer } from '../services/auth-ser';

export const authGuarGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthSer);
  const router = inject(Router);

  if (auth.isLogged()) {
    return true;
  } else {
    router.navigate(['']);
  return false;
  }
};
