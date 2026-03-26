/// <reference types="jest" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignupComponent } from './signup.component';
import { AuthService } from '../../core/services/auth.service';
import { LoggerService } from '../../core/services/logger.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import { UserRole } from '../../core/models/user.model';

describe('SignupComponent (Jest)', () => {
  let component: SignupComponent;
  let fixture: ComponentFixture<SignupComponent>;

  let authServiceMock: any;
  let loggerMock: any;
  let routerMock: any;

  beforeEach(async () => {

    authServiceMock = {
      signup: jest.fn(),
      saveAuthData: jest.fn()
    };

    loggerMock = {
      error: jest.fn()
    };

    routerMock = {
      navigate: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [SignupComponent],
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: LoggerService, useValue: loggerMock },
        { provide: Router, useValue: routerMock },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              queryParams: { userType: 'employee' }
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // ✅ 1. create
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ✅ 2. form invalid initially
  it('should be invalid when empty', () => {
    expect(component.signupForm.valid).toBeFalsy();
  });

  // ✅ 3. password mismatch validator
  it('should validate password mismatch', () => {
    component.signupForm.patchValue({
      password: '123456',
      confirmPassword: '654321'
    });

    expect(component.signupForm.errors?.['passwordMismatch']).toBeTruthy();
  });

  // ✅ 4. valid form submission (success)
  it('should signup successfully and navigate', () => {

    const mockResponse = { token: '123' };

    authServiceMock.signup.mockReturnValue(of(mockResponse));

    component.signupForm.patchValue({
      name: 'Test',
      email: 'test@gmail.com',
      password: '123456',
      confirmPassword: '123456',
      role: UserRole.EMPLOYEE,
      managerEmail: ''
    });

    component.onSubmit();

    expect(authServiceMock.signup).toHaveBeenCalled();
    expect(authServiceMock.saveAuthData).toHaveBeenCalledWith(mockResponse);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

  // ✅ 5. API error handling
  it('should handle signup error', () => {

    authServiceMock.signup.mockReturnValue(
      throwError(() => ({ message: 'Signup failed' }))
    );

    component.signupForm.patchValue({
      name: 'Test',
      email: 'test@gmail.com',
      password: '123456',
      confirmPassword: '123456',
      role: UserRole.EMPLOYEE,
      managerEmail: ''
    });

    component.onSubmit();

    expect(component.error).toBe('Signup failed');
    expect(loggerMock.error).toHaveBeenCalled();
    expect(component.loading).toBeFalsy();
  });

  // ✅ 6. invalid form submit
  it('should show error if form invalid', () => {

    component.signupForm.patchValue({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });

    component.onSubmit();

    expect(component.error).toBe('Please fill in all fields correctly');
  });

  // ✅ 7. goToLogin navigation
  it('should navigate to login', () => {
    component.goToLogin();

    expect(routerMock.navigate).toHaveBeenCalledWith(['/login']);
  });

});