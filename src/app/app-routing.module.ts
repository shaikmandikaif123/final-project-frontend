// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';

// import { HomeComponent } from './pages/home/home.component';
// import { LoginComponent } from './pages/login/login.component';
// import { SignupComponent } from './pages/signup/signup.component';
// import { DashboardComponent } from './pages/dashboard/dashboard.component';
// import { ApplyLeaveComponent } from './pages/apply-leave/apply-leave.component';
// import { LeaveBalanceComponent } from './pages/leave-balance/leave-balance.component';
// import { ManagerApprovalComponent } from './pages/manager-approval/manager-approval.component';
// import { ProfileComponent } from './pages/profile/profile.component';
// import { HolidayCalendarComponent } from './pages/holiday-calendar/holiday-calendar.component';

// import { AuthGuard } from './core/guards/auth.guard';
// import { ManagerGuard } from './core/guards/manager.guard';

// const routes: Routes = [
//   { path: '', redirectTo: '/home', pathMatch: 'full' },

//   { path: 'home', component: HomeComponent },

//   { path: 'login', component: LoginComponent },

//   { path: 'signup', component: SignupComponent },

//   { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },

//   { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },

//   { path: 'apply-leave', component: ApplyLeaveComponent, canActivate: [AuthGuard] },

//   { path: 'leave-balance', component: LeaveBalanceComponent, canActivate: [AuthGuard] },

//   { path: 'manager-approval', component: ManagerApprovalComponent, canActivate: [AuthGuard, ManagerGuard] },

// {
//   path: 'holiday-calendar',
//   loadComponent: () =>
//     import('./pages/holiday-calendar/holiday-calendar.component')
//       .then(c => c.HolidayCalendarComponent)
// }
// ];

// @NgModule({
//   imports: [
//     RouterModule.forRoot(routes, { enableTracing: true })
//   ],
//   exports: [RouterModule]
// })
// export class AppRoutingModule {}