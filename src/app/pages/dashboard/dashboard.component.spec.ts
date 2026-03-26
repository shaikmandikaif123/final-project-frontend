/// <reference types="jest" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { LeaveService } from '../../core/services/leave.service';
import { AuthService } from '../../core/services/auth.service';
import { ManagerService } from '../../core/services/manager.service';
import { of, throwError } from 'rxjs';

describe('DashboardComponent (Jest)', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  let leaveServiceMock: any;
  let authServiceMock: any;
  let managerServiceMock: any;

  beforeEach(async () => {

    leaveServiceMock = {
      getEmployeeLeaves: jest.fn()
    };

    authServiceMock = {
      getCurrentUser: jest.fn()
    };

    managerServiceMock = {
      getPendingLeaves: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        { provide: LeaveService, useValue: leaveServiceMock },
        { provide: AuthService, useValue: authServiceMock },
        { provide: ManagerService, useValue: managerServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
  });

  // ✅ 1. create
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ✅ 2. no user
  it('should do nothing if no user', () => {
    authServiceMock.getCurrentUser.mockReturnValue(null);

    fixture.detectChanges();

    expect(component.loading).toBeFalsy();
    expect(component.leaves).toEqual([]);
  });

  // ✅ 3. EMPLOYEE success
  it('should load employee leaves', () => {

    const mockLeaves = [
      { status: 'PENDING' },
      { status: 'APPROVED' }
    ];

    authServiceMock.getCurrentUser.mockReturnValue({
      id: 1,
      role: 'EMPLOYEE'
    });

    leaveServiceMock.getEmployeeLeaves.mockReturnValue(of(mockLeaves));

    fixture.detectChanges();

    expect(leaveServiceMock.getEmployeeLeaves).toHaveBeenCalledWith(1);
    expect(component.leaves).toEqual(mockLeaves);
    expect(component.loading).toBeFalsy();
  });

  // ✅ 4. EMPLOYEE error
  it('should handle employee leaves error', () => {

    authServiceMock.getCurrentUser.mockReturnValue({
      id: 1,
      role: 'EMPLOYEE'
    });

    leaveServiceMock.getEmployeeLeaves.mockReturnValue(
      throwError(() => ({}))
    );

    fixture.detectChanges();

    expect(component.error).toBe('Failed to load leaves');
    expect(component.loading).toBeFalsy();
  });

  // ✅ 5. MANAGER success
  it('should load manager pending leaves', () => {

    const mockLeaves = [
      { status: 'PENDING' }
    ];

    authServiceMock.getCurrentUser.mockReturnValue({
      id: 2,
      role: 'MANAGER'
    });

    managerServiceMock.getPendingLeaves.mockReturnValue(of(mockLeaves));

    fixture.detectChanges();

    expect(managerServiceMock.getPendingLeaves).toHaveBeenCalledWith(2);
    expect(component.leaves).toEqual(mockLeaves);
    expect(component.loading).toBeFalsy();
  });

  // ✅ 6. MANAGER error
  it('should handle manager leaves error', () => {

    authServiceMock.getCurrentUser.mockReturnValue({
      id: 2,
      role: 'MANAGER'
    });

    managerServiceMock.getPendingLeaves.mockReturnValue(
      throwError(() => ({}))
    );

    fixture.detectChanges();

    expect(component.error).toBe('Failed to load team leaves');
    expect(component.loading).toBeFalsy();
  });

  // ✅ 7. getPendingCount
  it('should return correct pending count', () => {
    component.leaves = [
      { status: 'PENDING' },
      { status: 'APPROVED' },
      { status: 'PENDING' }
    ] as any;

    expect(component.getPendingCount()).toBe(2);
  });

  // ✅ 8. getApprovedCount
  it('should return correct approved count', () => {
    component.leaves = [
      { status: 'APPROVED' },
      { status: 'APPROVED' }
    ] as any;

    expect(component.getApprovedCount()).toBe(2);
  });

  // ✅ 9. getRejectedCount
  it('should return correct rejected count', () => {
    component.leaves = [
      { status: 'REJECTED' },
      { status: 'PENDING' }
    ] as any;

    expect(component.getRejectedCount()).toBe(1);
  });

});