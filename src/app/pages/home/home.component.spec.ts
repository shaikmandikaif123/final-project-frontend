/// <reference types="jest" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { AuthService } from '../../core/services/auth.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Directive, Input } from '@angular/core';


// ✅ RouterLink Stub (clean solution)
@Directive({
  selector: '[routerLink]',
  standalone: true
})
class RouterLinkStubDirective {
  @Input() routerLink: any;
}

describe('HomeComponent (Jest)', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  let authServiceMock: any;
  let routerMock: any;

  beforeEach(async () => {

    authServiceMock = {
      isAuthenticated: jest.fn()
    };

    routerMock = {
      navigate: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [
        HomeComponent,
        RouterLinkStubDirective // ✅ replaces real RouterLink
      ],
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: Router, useValue: routerMock },

        // ✅ FIX: Required by RouterLink internally
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {},
            params: {},
            queryParams: {}
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // ✅ 1. should create
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ✅ 2. isAuthenticated true
  it('should return true if user is authenticated', () => {
    authServiceMock.isAuthenticated.mockReturnValue(true);

    expect(component.isAuthenticated()).toBeTruthy();
  });

  // ✅ 3. isAuthenticated false
  it('should return false if user is not authenticated', () => {
    authServiceMock.isAuthenticated.mockReturnValue(false);

    expect(component.isAuthenticated()).toBeFalsy();
  });

  // ✅ 4. manager login navigation
  it('should navigate to manager login', () => {
    component.goToManagerLogin();

    expect(routerMock.navigate).toHaveBeenCalledWith(
      ['/login'],
      { queryParams: { userType: 'manager' } }
    );
  });

  // ✅ 5. employee login navigation
  it('should navigate to employee login', () => {
    component.goToEmployeeLogin();

    expect(routerMock.navigate).toHaveBeenCalledWith(
      ['/login'],
      { queryParams: { userType: 'employee' } }
    );
  });

});