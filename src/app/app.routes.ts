import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Staff } from './pages/staff/staff';
import { authGuarGuard } from './guards/auth-guar-guard';

export const routes: Routes = [
    { path: '', component: Login },
    { path: 'register', component: Register },
    { path: 'staff', component: Staff, canActivate: [authGuarGuard] },
    { path: '**', redirectTo: '' }
];
