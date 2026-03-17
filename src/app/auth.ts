import { Injectable } from '@angular/core';

export interface User {
  name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private mockUsers: User[] = [
    { name: 'John Doe', email: 'john@example.com', password: 'password1' },
    { name: 'Jane Smith', email: 'jane@example.com', password: 'password2' }
  ];

  constructor() {
    this.initializeMockData();
  }

  // Initialize localStorage with mock data on first visit
  private initializeMockData(): void {
    const storedUsers = localStorage.getItem('users');
    if (!storedUsers) {
      // First time visiting - initialize with mock data
      localStorage.setItem('users', JSON.stringify(this.mockUsers));
    }
  }

  // Always read fresh data from localStorage
  private getAllUsers(): User[] {
    const storedUsers = localStorage.getItem('users');
    return storedUsers ? JSON.parse(storedUsers) : this.mockUsers;
  }

  // Save users to localStorage
  private saveUsers(users: User[]): void {
    localStorage.setItem('users', JSON.stringify(users));
  }

  signup(user: User): boolean {
    const allUsers = this.getAllUsers();
    
    // Check if email already exists
    if (allUsers.find(u => u.email === user.email)) {
      return false;
    }
    
    // Add new user and save immediately
    allUsers.push(user);
    this.saveUsers(allUsers);
    return true;
  }

  login(email: string, password: string): boolean {
    const allUsers = this.getAllUsers();
    const user = allUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    } else {
      localStorage.setItem('isLoggedIn', 'false');
      return false;
    }
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  getCurrentUser(): User | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  getMockUsers(): User[] {
    return this.mockUsers;
  }
}