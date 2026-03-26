/// <reference types="jest" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar.component';
import { AuthService } from '../../core/services/auth.service';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

describe('NavbarComponent (Jest)', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  let authServiceMock: any;

  beforeEach(async () => {

    authServiceMock = {
      logout: jest.fn(),
      isManager: jest.fn(),
      isEmployee: jest.fn(),
      currentUser$: of(null)
    };

    await TestBed.configureTestingModule({
      imports: [
        NavbarComponent,
        RouterTestingModule
      ],
      providers: [
        { provide: AuthService, useValue: authServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle menu', () => {
    component.toggleMenu();
    expect(component.isMenuOpen).toBeTruthy();
  });

  it('should close menu', () => {
    component.isMenuOpen = true;
    component.closeMenu();
    expect(component.isMenuOpen).toBeFalsy();
  });

});