import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { User, UserRole, AuthState } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // ========== PRIVATE STATE ==========
  private readonly STORAGE_KEY = 'auth_state';
  
  private authStateSubject: BehaviorSubject<AuthState>;
  
  // ========== PUBLIC OBSERVABLES ==========
  public authState$: Observable<AuthState>;
  public currentUser$: Observable<User | null>;
  public isAuthenticated$: Observable<boolean>;
  public userRole$: Observable<UserRole | null>;

  constructor(private router: Router) {
    // Initialize from localStorage
    const savedState = this.loadFromStorage();
    this.authStateSubject = new BehaviorSubject<AuthState>(savedState);
    
    // Create derived observables
    this.authState$ = this.authStateSubject.asObservable();
    this.currentUser$ = this.authState$.pipe(map(state => state.user));
    this.isAuthenticated$ = this.authState$.pipe(map(state => state.isAuthenticated));
    this.userRole$ = this.authState$.pipe(map(state => state.user?.role || null));
  }

  // ========== GETTERS (Sync access) ==========
  get currentUserValue(): User | null {
    return this.authStateSubject.value.user;
  }

  get currentRole(): UserRole | null {
    return this.currentUserValue?.role || null;
  }

  get isAuthenticated(): boolean {
    return this.authStateSubject.value.isAuthenticated;
  }

  // ========== AUTHENTICATION METHODS ==========
  login(email: string, password: string): Observable<User> {
    // Simulate API call
    return new Observable(observer => {
      setTimeout(() => {
        // Mock user data
        const user: User = {
          id: '1',
          name: 'Minh Tran',
          email: email,
          role: UserRole.ADMIN, // or MANAGER, USER based on API response
          avatar: 'https://i.pravatar.cc/150?img=1',
          permissions: ['create', 'edit', 'delete', 'view'],
          createdAt: new Date()
        };

        const token = 'mock-jwt-token-' + Date.now();

        // Update state
        this.updateAuthState({
          user,
          isAuthenticated: true,
          token
        });

        observer.next(user);
        observer.complete();
      }, 1000);
    });
  }

  logout() {
    // Clear state
    this.updateAuthState({
      user: null,
      isAuthenticated: false,
      token: null
    });

    // Clear storage
    localStorage.removeItem(this.STORAGE_KEY);
    
    // Navigate to login
    this.router.navigate(['/login']);
  }

  // ========== USER ROLE CHECKS ==========
  hasRole(role: UserRole): boolean {
    return this.currentRole === role;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    return roles.includes(this.currentRole as UserRole);
  }

  isAdmin(): boolean {
    return this.currentRole === UserRole.ADMIN;
  }

  isManager(): boolean {
    return this.currentRole === UserRole.MANAGER;
  }

  canEdit(): boolean {
    return this.hasAnyRole([UserRole.ADMIN, UserRole.MANAGER]);
  }

  canDelete(): boolean {
    return this.isAdmin();
  }

  hasPermission(permission: string): boolean {
    return this.currentUserValue?.permissions?.includes(permission) || false;
  }

  // ========== UPDATE USER ==========
  updateUser(updates: Partial<User>) {
    const currentState = this.authStateSubject.value;
    if (currentState.user) {
      const updatedUser = { ...currentState.user, ...updates };
      this.updateAuthState({
        ...currentState,
        user: updatedUser
      });
    }
  }

  updateUserRole(role: UserRole) {
    this.updateUser({ role });
  }

  // ========== PRIVATE HELPERS ==========
  private updateAuthState(state: AuthState) {
    this.authStateSubject.next(state);
    this.saveToStorage(state);
  }

  private saveToStorage(state: AuthState) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving auth state:', error);
    }
  }

  private loadFromStorage(): AuthState {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('Error loading auth state:', error);
    }
    
    // Default state
    return {
      user: null,
      isAuthenticated: false,
      token: null
    };
  }

  // ========== TOKEN MANAGEMENT ==========
  getToken(): string | null {
    return this.authStateSubject.value.token;
  }

  setToken(token: string) {
    const currentState = this.authStateSubject.value;
    this.updateAuthState({
      ...currentState,
      token
    });
  }
}
  isHR(): boolean {
    return this.currentRole === UserRole.HR;
  }

  canEditApplication(): boolean {
    return this.hasAnyRole([UserRole.ADMIN, UserRole.HR]);
  }

  canApproveFinalDecision(): boolean {
    return this.isAdmin();
  }
