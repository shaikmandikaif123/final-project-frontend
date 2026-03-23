import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../core/services/leave.service';
import { Leave } from '../../core/models/leave.model';

@Component({
  selector: 'app-manager-approval',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './manager-approval.component.html'
})
export class ManagerApprovalComponent implements OnInit {

  // List of pending leaves
  pendingLeaves: Leave[] = [];

  // Currently selected leave
  selectedLeave?: Leave;

  // Rejection reason input
  rejectionReason = '';

  // UI states
  loading = false;
  actionLoading = false; // 👈 for button loading
  error = '';
  successMessage = ''; // 👈 success feedback

  showRejectionForm = false;

  currentUser: any;

  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
    const user = localStorage.getItem('currentUser');

    if (user) {
      this.currentUser = JSON.parse(user);
      const managerId = Number(this.currentUser.id);

      this.loading = true;

      this.leaveService.getPendingLeaves(managerId).subscribe({
        next: (leaves: Leave[]) => {
          this.pendingLeaves = leaves;
          this.loading = false;
        },
        error: () => {
          this.error = "Failed to load leaves";
          this.loading = false;
        }
      });
    }
  }

  // Select a leave from list
  selectLeave(leave: Leave) {
    this.selectedLeave = leave;
    this.successMessage = ''; // clear old messages
  }


// ✅ APPROVE LEAVE
approveLeave() {
  if (!this.selectedLeave) return;

  this.actionLoading = true;
  this.error = '';
  this.successMessage = '';

  const leaveId = Number(this.selectedLeave.leaveId);

  this.leaveService.approveLeave(leaveId).subscribe({
    next: (res) => {
      console.log('✅ APPROVE SUCCESS RESPONSE:', res);

      // Remove from UI
      this.pendingLeaves = this.pendingLeaves.filter(
        l => l.leaveId !== leaveId
      );

      // Success message
      this.successMessage = 'Leave Approved ✅';

      // Reset UI
      this.selectedLeave = undefined;
      this.actionLoading = false;
    },
    error: (err) => {
      console.log('❌ APPROVE ERROR RESPONSE:', err);

      // 🔥 Show actual backend error if exists
      this.error = err?.error || 'Failed to approve leave';

      this.actionLoading = false;
    }
  });
}


// ✅ REJECT LEAVE
rejectLeave() {
  if (!this.selectedLeave) return;

  this.actionLoading = true;
  this.error = '';
  this.successMessage = '';

  const leaveId = Number(this.selectedLeave.leaveId);

  this.leaveService.rejectLeave(leaveId).subscribe({
    next: (res) => {
      console.log('✅ REJECT SUCCESS RESPONSE:', res);

      // Remove from UI
      this.pendingLeaves = this.pendingLeaves.filter(
        l => l.leaveId !== leaveId
      );

      // Success message
      this.successMessage = 'Leave Rejected ❌';

      // Reset UI
      this.selectedLeave = undefined;
      this.showRejectionForm = false;
      this.rejectionReason = '';

      this.actionLoading = false;
    },
    error: (err) => {
      console.log('❌ REJECT ERROR RESPONSE:', err);

      // 🔥 Show actual backend error if exists
      this.error = err?.error || 'Failed to reject leave';

      this.actionLoading = false;
    }
  });
}


  // Show rejection textarea
  showRejectForm() {
    this.showRejectionForm = true;
  }


  // Cancel rejection
  cancelAction() {
    this.showRejectionForm = false;
    this.rejectionReason = '';
  }
}