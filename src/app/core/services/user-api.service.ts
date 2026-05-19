import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserApiService {
  private mockUsers: User[] = [
    { id: '1', name: 'Alice Smith', email: 'alice@example.com', isActive: true },
    { id: '2', name: 'Bob Jones', email: 'bob@example.com', isActive: false },
    { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', isActive: true }
  ];

  getUsers(): Observable<User[]> {
    return of([...this.mockUsers]).pipe(delay(500));
  }

  addUser(user: Omit<User, 'id'>): Observable<User> {
    const newUser: User = {
      ...user,
      id: Math.random().toString(36).substring(2, 9)
    };
    this.mockUsers.push(newUser);
    return of(newUser).pipe(delay(300));
  }

  updateUser(user: User): Observable<User> {
    const index = this.mockUsers.findIndex(u => u.id === user.id);
    if (index !== -1) {
      this.mockUsers[index] = { ...user };
    }
    return of({ ...user }).pipe(delay(300));
  }

  deleteUser(id: string): Observable<string> {
    this.mockUsers = this.mockUsers.filter(u => u.id !== id);
    return of(id).pipe(delay(300));
  }
}
