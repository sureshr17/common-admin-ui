import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(username: string, password: string): Observable<boolean> {
    const ok = username === 'admin' && password === 'admin';
    return of(ok);
  }

  logout(): void {
    // implement logout logic (clear tokens, redirect, etc.)
  }

  isAuthenticated(): boolean {
    return false;
  }
}
