# 🌱 Hospital Management System - Seed Data Guide

## Quick Start with Seed Data

### 1. Run Seed Script
```bash
npm run seed
```

This will populate your database with comprehensive test data including:
- **8 Departments** (Cardiology, Neurology, Orthopedics, Pediatrics, Dermatology, Emergency, General Medicine, Oncology)
- **2 Admin Users** (admin, subadmin)
- **8 Doctors** (1 per department with realistic schedules)
- **8 Staff Members** (nurses and receptionists)
- **12 Patient Users** (with diverse demographics)
- **15 Appointments** (past, present, and future)

### 2. Test Accounts

#### 👑 Admin Accounts
| Role | Email | Password | Purpose |
|------|-------|----------|---------|
| Admin | admin@hospital.com | admin123 | Full system access |
| Sub-Admin | subadmin@hospital.com | subadmin123 | Department-specific admin |

#### 👨‍⚕️ Doctor Accounts
| Name | Email | Password | Department | Available Days |
|------|-------|----------|------------|----------------|
| Dr. James Rodriguez | dr.james@hospital.com | doctor123 | Cardiology | Mon-Fri |
| Dr. Emily Thompson | dr.emily@hospital.com | doctor123 | Neurology | Mon, Wed, Fri |
| Dr. Robert Kim | dr.robert@hospital.com | doctor123 | Orthopedics | Tue, Thu, Sat |
| Dr. Lisa Patel | dr.lisa@hospital.com | doctor123 | Pediatrics | Mon-Fri |
| Dr. Ahmed Hassan | dr.ahmed@hospital.com | doctor123 | Dermatology | Mon, Wed, Fri |
| Dr. Maria Gonzalez | dr.maria@hospital.com | doctor123 | Emergency | Daily (24/7) |
| Dr. David Brown | dr.david@hospital.com | doctor123 | General Medicine | Mon-Fri |
| Dr. Jennifer Lee | dr.jennifer@hospital.com | doctor123 | Oncology | Tue, Thu |

#### 👥 Staff Accounts
| Name | Email | Password | Department | Role |
|------|-------|----------|------------|------|
| Alice Johnson | alice.staff@hospital.com | staff123 | Cardiology | Staff |
| Bob Martinez | bob.staff@hospital.com | staff123 | Neurology | Staff |
| Carol Davis | carol.staff@hospital.com | staff123 | Orthopedics | Staff |
| Daniel Wilson | daniel.staff@hospital.com | staff123 | Pediatrics | Staff |
| Eva Anderson | eva.staff@hospital.com | staff123 | Dermatology | Sub-Admin |
| Frank Taylor | frank.staff@hospital.com | staff123 | Emergency | Staff |
| Grace Miller | grace.staff@hospital.com | staff123 | General Medicine | Staff |
| Henry Clark | henry.staff@hospital.com | staff123 | Oncology | Sub-Admin |

#### 🤒 Patient Accounts (Sample)
| Name | Email | Password | Age | Gender |
|------|-------|----------|-----|--------|
| John Smith | john.smith@email.com | patient123 | 45 | Male |
| Emma Davis | emma.davis@email.com | patient123 | 32 | Female |
| Michael Johnson | michael.johnson@email.com | patient123 | 28 | Male |
| Sarah Williams | sarah.williams@email.com | patient123 | 39 | Female |
| ... and 8 more | ... | patient123 | ... | ... |

### 3. Quick Testing Scenarios

#### 🧪 Scenario 1: Admin Dashboard
1. Login as admin: `admin@hospital.com / admin123`
2. GET `/api/admin/hospital-statistics` - View hospital overview
3. GET `/api/analytics/admin-dashboard` - Department statistics

#### 🧪 Scenario 2: Staff Booking Appointments
1. Login as staff: `alice.staff@hospital.com / staff123`
2. GET `/api/staff/today-schedules` - View today's doctor schedules
3. POST `/api/staff/book-appointment` - Book appointment for patient

#### 🧪 Scenario 3: Doctor Viewing Schedule
1. Login as doctor: `dr.james@hospital.com / doctor123`
2. GET `/api/doctors/my/today-appointments` - View today's appointments
3. GET `/api/doctors/my/monthly-statistics` - View monthly stats

#### 🧪 Scenario 4: Patient Experience  
1. Login as patient: `john.smith@email.com / patient123`
2. GET `/api/appointments/my-history` - View appointment history
3. POST `/api/appointments/book` - Book new appointment

### 4. Sample API Requests

#### Book Appointment (Staff)
```json
POST /api/staff/book-appointment
Authorization: Bearer <staff_token>
{
  "patientId": "6703b1...", // John Smith's ID
  "doctorId": "6703b2...",   // Dr. James Rodriguez ID
  "departmentId": "6703b3...", // Cardiology ID
  "date": "2025-10-12",
  "time": "10:00"
}
```

#### Update Appointment Status
```json
PUT /api/staff/appointments/<appointment_id>/status
Authorization: Bearer <staff_token>
{
  "status": "attended"
}
```

### 5. Database Statistics After Seeding

- **Total Users**: 14 (2 admins + 12 patients)
- **Total Doctors**: 8 (across all specializations)
- **Total Staff**: 8 (nurses and receptionists)
- **Total Departments**: 8 (major hospital departments)
- **Total Appointments**: 15 (mix of past, present, future)

### 6. Appointment Distribution

- **Past Appointments**: 4 (2 attended, 2 missed)
- **Today's Appointments**: 4 (all booked)
- **Future Appointments**: 7 (all booked)

### 7. Features You Can Test Immediately

✅ **User Authentication**: All role-based login flows
✅ **Appointment Booking**: Smart slot management
✅ **Schedule Management**: Doctor availability and conflicts
✅ **Analytics**: All 5 aggregation pipelines with real data
✅ **Status Updates**: Appointment workflow management
✅ **Role-based Access**: Different permissions per role
✅ **Search & Filtering**: Appointments by date, doctor, patient
✅ **Cron Jobs**: Automated appointment status updates

### 8. Reset Database

To clear and reseed the database:
```bash
npm run seed
```

The script automatically clears existing data before inserting new seed data.

---

**Your Hospital Management System is now ready for comprehensive testing with realistic data! 🏥✨**