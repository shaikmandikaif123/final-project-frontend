/// <reference types="jest" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileComponent } from './profile.component';
import { AuthService } from '../../core/services/auth.service';
import { LoggerService } from '../../core/services/logger.service';
import { Router } from '@angular/router';

describe('ProfileComponent (Jest)', () => {
  let component: ProfileComponent;
  let fixture: ComponentFixture<ProfileComponent>;

  let authServiceMock: any;
  let loggerMock: any;
  let routerMock: any;

  beforeEach(async () => {

    authServiceMock = {
      getCurrentUser: jest.fn(),
      isManager: jest.fn(),
      logout: jest.fn()
    };

    loggerMock = {
      error: jest.fn()
    };

    routerMock = {
      navigate: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [ProfileComponent], // ✅ standalone
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: LoggerService, useValue: loggerMock },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
  });

  // ✅ 1. should create
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ✅ 2. ngOnInit with user
  it('should set currentUser if user exists', () => {
    const mockUser = { id: 1, name: 'Test User' };

    authServiceMock.getCurrentUser.mockReturnValue(mockUser);

    fixture.detectChanges(); // triggers ngOnInit

    expect(component.currentUser).toEqual(mockUser);
    expect(component.loading).toBeFalsy();
    expect(component.error).toBe('');
  });

  // ✅ 3. ngOnInit without user
  it('should handle missing user', () => {
    authServiceMock.getCurrentUser.mockReturnValue(null);

    fixture.detectChanges();

    expect(component.currentUser).toBeNull();
    expect(component.error).toBe('No user information available');
    expect(loggerMock.error).toHaveBeenCalled();
    expect(component.loading).toBeFalsy();
  });

  // ✅ 4. isManager()
  it('should return true if user is manager', () => {
    authServiceMock.isManager.mockReturnValue(true);

    const result = component.isManager();

    expect(result).toBeTruthy();
  });

  // ✅ 5. goBack()
  it('should navigate to dashboard', () => {
    component.goBack();

    expect(routerMock.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

  // ✅ 6. logout()
  it('should logout and navigate to home', () => {
    component.logout();

    expect(authServiceMock.logout).toHaveBeenCalled();
    expect(routerMock.navigate).toHaveBeenCalledWith(['/home']);
  });

});