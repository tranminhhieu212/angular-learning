# Application Management System - Implementation Guide

## Overview
A role-based application management system with HR and Admin roles handling candidate applications through a 4-tab workflow.

## Roles & Permissions

### HR Role
- Can create new applications
- Can fill in all tabs EXCEPT Final Decision (Tab 4)
- Can edit basic info, experiences, education, skills, personal info, and payroll

### Admin Role
- Can view all data
- Can fill Final Decision (Tab 4)
- Can approve/reject applications
- Final authority on salary and hiring decisions

## Workflow

```
1. HR creates application → Fills Tab 1 (Basic Info)
2. HR adds Tab 2 (Experiences, Education, Skills)
3. HR completes Tab 3 (Personal Info & Payroll)
4. HR submits for Admin review
5. Admin reviews all tabs (1-3)
6. Admin fills Tab 4 (Final Decision: salary, start date, notes)
7. Admin approves/rejects → Application moves to next stage or archived
```

## Data Models

### Application Status
- DRAFT: Being filled by HR
- IN_REVIEW: Submitted for Admin review
- APPROVED: Admin approved
- REJECTED: Admin rejected

### Tab Structure

#### Tab 1: Basic Information (All roles)
- First Name, Last Name
- Email, Phone
- Position Applied For
- Application Date

#### Tab 2: Professional Background (HR fills)
- **Experiences** (Array)
  - Company, Position
  - Start/End Dates
  - Current role checkbox
  - Description
  
- **Education** (Array)
  - Institution, Degree, Field
  - Start/End Dates
  - Current studies checkbox

- **Skills** (Array)
  - Skill Name
  - Level (Beginner/Intermediate/Advanced/Expert)
  - Years of Experience

#### Tab 3: Personal & Payroll (HR fills)
- **Personal Info**
  - Date of Birth
  - Address, City, Country, Nationality
  - Emergency Contact (Name, Relationship, Phone)

- **Payroll Info**
  - Bank Name, Account Number
  - Account Holder Name
  - Tax ID, Insurance Number

- **Activities Log** (Auto-generated)
  - Timestamp, User, Role, Action, Description

#### Tab 4: Final Decision (Admin ONLY)
- Approved (Yes/No)
- Salary Offer
- Currency
- Proposed Start Date
- Notes/Comments
- Decided By, Decided At (Auto-filled)

## File Structure

```
src/app/applications/
├── models/
│   └── application.model.ts       # All interfaces and enums
├── services/
│   └── application.service.ts     # CRUD operations
├── guards/
│   └── role.guard.ts               # Route protection
├── components/
│   ├── application-form/           # Main 4-tab form
│   │   ├── application-form.component.ts
│   │   ├── application-form.component.html
│   │   └── application-form.component.scss
│   ├── application-list/           # List all applications
│   │   ├── application-list.component.ts
│   │   ├── application-list.component.html
│   │   └── application-list.component.scss
│   └── application-detail/         # View-only details
│       ├── application-detail.component.ts
│       ├── application-detail.component.html
│       └── application-detail.component.scss
└── applications.module.ts          # Feature module
```

## Routing Configuration

```typescript
const routes: Routes = [
  {
    path: 'applications',
    canActivate: [RoleGuard],
    data: { roles: [UserRole.ADMIN, UserRole.HR] },
    children: [
      { path: '', component: ApplicationListComponent },
      { path: 'new', component: ApplicationFormComponent },
      { path: ':id', component: ApplicationDetailComponent },
      { path: ':id/edit', component: ApplicationFormComponent }
    ]
  }
];
```

## Key Features

### 1. Tab Navigation
- 4 tabs with Next/Previous buttons
- Tab 4 only visible to Admin
- Validation on each tab before proceeding
- Auto-save on tab change

### 2. Permission Checks
```typescript
// In component
canEditApplication(): boolean {
  return this.authService.hasAnyRole([UserRole.ADMIN, UserRole.HR]);
}

canAccessFinalDecision(): boolean {
  return this.authService.isAdmin();
}

// In template
<div *ngIf="authService.isAdmin()">
  <!-- Final Decision Tab -->
</div>
```

### 3. Activity Tracking
Every action is logged:
- Application created
- Status changed
- Tab updated
- Final decision made

### 4. Form Validation
- Required fields on each tab
- Email validation
- Number validation for salary
- Date validation

## Implementation Steps

### 1. Install Required Dependencies
```bash
npm install @angular/forms @angular/router
npm install ng-zorro-antd  # For UI components
```

### 2. Update app.module.ts
```typescript
import { ApplicationsModule } from './applications/applications.module';

@NgModule({
  imports: [
    // ... other imports
    ApplicationsModule
  ]
})
```

### 3. Add Route to Sidebar
```html
<a routerLink="/applications" routerLinkActive="active" class="nav-item">
  <span class="nav-icon">📄</span>
  <span class="nav-text">Applications</span>
</a>
```

### 4. Test Workflow
1. Login as HR user
2. Create new application
3. Fill tabs 1-3
4. Submit for review
5. Logout, login as Admin
6. Review application
7. Fill final decision
8. Approve/Reject

## UI Components (Using ng-zorro-antd)

- `nz-tabs` for tab navigation
- `nz-form` for form layouts
- `nz-input` for text inputs
- `nz-date-picker` for dates
- `nz-input-number` for salary
- `nz-select` for dropdowns
- `nz-button` for actions
- `nz-table` for application list
- `nz-tag` for status badges
- `nz-card` for sections

## Status Badges
```html
<nz-tag [nzColor]="getStatusColor(application.status)">
  {{ application.status }}
</nz-tag>
```

Colors:
- DRAFT: blue
- IN_REVIEW: orange
- APPROVED: green
- REJECTED: red

## Next Steps

1. ✅ Models created
2. ✅ Services created
3. ✅ Guards created
4. 🔄 Components (in progress)
5. ⏳ Routing setup
6. ⏳ Module configuration
7. ⏳ Testing

