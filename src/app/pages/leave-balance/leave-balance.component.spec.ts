/// <reference types="jest" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LeaveBalanceComponent } from './leave-balance.component';
import { LeaveService } from '../../core/services/leave.service';
import { of, throwError } from 'rxjs';

describe('LeaveBalanceComponent (Jest)', () => {
  let component: LeaveBalanceComponent;
  let fixture: ComponentFixture<LeaveBalanceComponent>;

  let leaveServiceMock: any;

  beforeEach(async () => {

    leaveServiceMock = {
      getLeaveBalance: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [LeaveBalanceComponent],
      providers: [
        { provide: LeaveService, useValue: leaveServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LeaveBalanceComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear(); // ✅ clean between tests
  });

  // ✅ 1. create
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ✅ 2. should NOT call API if no user in localStorage
  it('should not call API if user not found in localStorage', () => {

    fixture.detectChanges(); // ngOnInit

    expect(leaveServiceMock.getLeaveBalance).not.toHaveBeenCalled();
  });

  // ✅ 3. should load leave balance successfully
  it('should load leave balance on init', () => {

    const mockBalance = {
      total: 20,
      used: 5,
      remaining: 15
    };

    localStorage.setItem('currentUser', JSON.stringify({ id: 1 }));

    leaveServiceMock.getLeaveBalance.mockReturnValue(of(mockBalance));

    fixture.detectChanges();

    expect(leaveServiceMock.getLeaveBalance).toHaveBeenCalledWith(1);
    expect(component.leaveBalance).toEqual(mockBalance);
    expect(component.loading).toBeFalsy();
    expect(component.error).toBe('');
  });

  // ✅ 4. should handle API error
  it('should handle error when API fails', () => {

    localStorage.setItem('currentUser', JSON.stringify({ id: 1 }));

    leaveServiceMock.getLeaveBalance.mockReturnValue(
      throwError(() => ({}))
    );

    fixture.detectChanges();

    expect(component.error).toBe('Failed to load leave balance');
    expect(component.loading).toBeFalsy();
  });

});