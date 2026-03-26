/// <reference types="jest" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManagerApprovalComponent } from './manager-approval.component';
import { LeaveService } from '../../core/services/leave.service';
import { of, throwError } from 'rxjs';

describe('ManagerApprovalComponent (Jest)', () => {
  let component: ManagerApprovalComponent;
  let fixture: ComponentFixture<ManagerApprovalComponent>;

  let leaveServiceMock: any;

  beforeEach(async () => {

    leaveServiceMock = {
      getPendingLeaves: jest.fn(),
      approveLeave: jest.fn(),
      rejectLeave: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [ManagerApprovalComponent],
      providers: [
        { provide: LeaveService, useValue: leaveServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ManagerApprovalComponent);
    component = fixture.componentInstance;
  });

  // ✅ 1. should create
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ✅ 2. ngOnInit success
  it('should load pending leaves on init', () => {
    const mockLeaves = [{ leaveId: 1 }];

    localStorage.setItem('currentUser', JSON.stringify({ id: 1 }));

    leaveServiceMock.getPendingLeaves.mockReturnValue(of(mockLeaves));

    fixture.detectChanges(); // triggers ngOnInit

    expect(leaveServiceMock.getPendingLeaves).toHaveBeenCalledWith(1);
    expect(component.pendingLeaves).toEqual(mockLeaves);
    expect(component.loading).toBeFalsy();
  });

  // ✅ 3. ngOnInit error
  it('should handle error while loading leaves', () => {
    localStorage.setItem('currentUser', JSON.stringify({ id: 1 }));

    leaveServiceMock.getPendingLeaves.mockReturnValue(
      throwError(() => ({}))
    );

    fixture.detectChanges();

    expect(component.error).toBe('Failed to load leaves');
    expect(component.loading).toBeFalsy();
  });

  // ✅ 4. selectLeave
  it('should select a leave', () => {
    const leave = { leaveId: 1 };

    component.selectLeave(leave as any);

    expect(component.selectedLeave).toEqual(leave);
    expect(component.successMessage).toBe('');
  });

  // ✅ 5. approveLeave success
  it('should approve leave successfully', () => {
    const leave = { leaveId: 1 };

    component.pendingLeaves = [leave as any];
    component.selectedLeave = leave as any;

    leaveServiceMock.approveLeave.mockReturnValue(of({}));

    component.approveLeave();

    expect(leaveServiceMock.approveLeave).toHaveBeenCalledWith(1);
    expect(component.pendingLeaves.length).toBe(0);
    expect(component.successMessage).toBe('Leave Approved ✅');
    expect(component.selectedLeave).toBeUndefined();
    expect(component.actionLoading).toBeFalsy();
  });

  // ✅ 6. approveLeave error
  it('should handle approve error', () => {
    const leave = { leaveId: 1 };

    component.selectedLeave = leave as any;

    leaveServiceMock.approveLeave.mockReturnValue(
      throwError(() => ({ error: 'Approve failed' }))
    );

    component.approveLeave();

    expect(component.error).toBe('Approve failed');
    expect(component.actionLoading).toBeFalsy();
  });

  // ✅ 7. rejectLeave success
  it('should reject leave successfully', () => {
    const leave = { leaveId: 1 };

    component.pendingLeaves = [leave as any];
    component.selectedLeave = leave as any;

    leaveServiceMock.rejectLeave.mockReturnValue(of({}));

    component.rejectLeave();

    expect(leaveServiceMock.rejectLeave).toHaveBeenCalledWith(1);
    expect(component.pendingLeaves.length).toBe(0);
    expect(component.successMessage).toBe('Leave Rejected ❌');
    expect(component.selectedLeave).toBeUndefined();
    expect(component.showRejectionForm).toBeFalsy();
    expect(component.rejectionReason).toBe('');
  });

  // ✅ 8. rejectLeave error
  it('should handle reject error', () => {
    const leave = { leaveId: 1 };

    component.selectedLeave = leave as any;

    leaveServiceMock.rejectLeave.mockReturnValue(
      throwError(() => ({ error: 'Reject failed' }))
    );

    component.rejectLeave();

    expect(component.error).toBe('Reject failed');
    expect(component.actionLoading).toBeFalsy();
  });

  // ✅ 9. showRejectForm
  it('should show rejection form', () => {
    component.showRejectForm();

    expect(component.showRejectionForm).toBeTruthy();
  });

  // ✅ 10. cancelAction
  it('should cancel rejection', () => {
    component.showRejectionForm = true;
    component.rejectionReason = 'test';

    component.cancelAction();

    expect(component.showRejectionForm).toBeFalsy();
    expect(component.rejectionReason).toBe('');
  });

});