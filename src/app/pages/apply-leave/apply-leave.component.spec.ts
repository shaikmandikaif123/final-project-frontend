/// <reference types="jest" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ApplyLeaveComponent } from './apply-leave.component';
import { LeaveService } from '../../core/services/leave.service';
import { AuthService } from '../../core/services/auth.service';
import { HolidayService } from '../../core/services/holiday.service';
import { LoggerService } from '../../core/services/logger.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

describe('ApplyLeaveComponent (Jest)', () => {
  let component: ApplyLeaveComponent;
  let fixture: ComponentFixture<ApplyLeaveComponent>;

  let leaveServiceMock: any;
  let authServiceMock: any;
  let holidayServiceMock: any;
  let loggerMock: any;
  let routerMock: any;

  beforeEach(async () => {

    leaveServiceMock = {
      applyLeave: jest.fn()
    };

    authServiceMock = {
      getCurrentUser: jest.fn()
    };

    holidayServiceMock = {
      loadHolidays: jest.fn(),
      setHolidays: jest.fn(),
      isWeekend: jest.fn(),
      isHoliday: jest.fn()
    };

    loggerMock = {
      info: jest.fn(),
      warn: jest.fn()
    };

    routerMock = {
      navigate: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [ApplyLeaveComponent],
      providers: [
        { provide: LeaveService, useValue: leaveServiceMock },
        { provide: AuthService, useValue: authServiceMock },
        { provide: HolidayService, useValue: holidayServiceMock },
        { provide: LoggerService, useValue: loggerMock },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ApplyLeaveComponent);
    component = fixture.componentInstance;
  });

  // ✅ 1. create
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ✅ 2. ngOnInit loads holidays
  it('should load holidays on init', () => {
    holidayServiceMock.loadHolidays.mockReturnValue(of([]));

    fixture.detectChanges(); // triggers ngOnInit

    expect(loggerMock.info).toHaveBeenCalled();
    expect(holidayServiceMock.loadHolidays).toHaveBeenCalled();
    expect(holidayServiceMock.setHolidays).toHaveBeenCalled();
  });

  // ✅ 3. ngOnInit error case
  it('should handle holiday load error', () => {
    holidayServiceMock.loadHolidays.mockReturnValue(
      throwError(() => ({}))
    );

    fixture.detectChanges();

    expect(loggerMock.warn).toHaveBeenCalled();
  });

  // ✅ 4. invalid form submit
  it('should show error if form is invalid', () => {
    component.leaveForm.patchValue({
      reason: ''
    });

    component.onSubmit();

    expect(component.error).toBe('Please fill all fields correctly');
  });

  // ✅ 5. user not authenticated
  it('should show error if user not authenticated', () => {

    authServiceMock.getCurrentUser.mockReturnValue(null);

    component.leaveForm.patchValue({
      startDate: '2026-03-26',
      endDate: '2026-03-27',
      reason: 'Valid reason here'
    });

    component.onSubmit();

    expect(component.error).toBe('User not authenticated');
  });

  // ✅ 6. successful leave apply
  it('should apply leave successfully', () => {

    authServiceMock.getCurrentUser.mockReturnValue({ id: 1 });

    leaveServiceMock.applyLeave.mockReturnValue(of({}));

    component.leaveForm.patchValue({
      startDate: '2026-03-26',
      endDate: '2026-03-27',
      reason: 'Valid reason here'
    });

    component.onSubmit();

    expect(leaveServiceMock.applyLeave).toHaveBeenCalled();
    expect(component.success).toBe('Leave applied successfully');
    expect(routerMock.navigate).toHaveBeenCalledWith(['/dashboard']);
    expect(component.loading).toBeFalsy();
  });

  // ✅ 7. apply leave error
  it('should handle apply leave error', () => {

    authServiceMock.getCurrentUser.mockReturnValue({ id: 1 });

    leaveServiceMock.applyLeave.mockReturnValue(
      throwError(() => ({}))
    );

    component.leaveForm.patchValue({
      startDate: '2026-03-26',
      endDate: '2026-03-27',
      reason: 'Valid reason here'
    });

    component.onSubmit();

    expect(component.error).toBe('Failed to apply leave');
    expect(component.loading).toBeFalsy();
  });

  // ✅ 8. calculateWorkingDays
  it('should calculate working days correctly', () => {

    component.leaveForm.patchValue({
      startDate: '2026-03-23',
      endDate: '2026-03-25'
    });

    holidayServiceMock.isWeekend.mockReturnValue(false);
    holidayServiceMock.isHoliday.mockReturnValue(false);

    const result = component.calculateWorkingDays();

    expect(result).toBe(3);
  });

  // ✅ 9. goBack navigation
  it('should navigate back to dashboard', () => {
    component.goBack();

    expect(routerMock.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

});