# Vyapar Frontend

A comprehensive business management application built with React, featuring mobile number authentication and multiple business management modules.

## Features

✅ **Mobile Number Login** - OTP-based authentication  
✅ **Dashboard** - Overview of business metrics  
✅ **Attendance** - Employee attendance tracking  
✅ **Salary** - Salary management and disbursement  
✅ **Expense** - Business expense tracking  
✅ **Documents** - Document storage and management  
✅ **Income** - Income and revenue tracking  
✅ **Investments** - Investment portfolio management  
✅ **My Sites** - Multi-location management  
✅ **Reports** - Generate business reports  
✅ **My Profile** - User profile management  
✅ **Settings** - Application preferences  

## Technology Stack

- **React 18.2** - UI framework
- **Vite** - Build tool
- **React Router 6** - Navigation
- **CSS3** - Styling
- **Context API** - State management

## Getting Started

### Installation

1. Navigate to the project directory:
```bash
cd vyapar-frontend
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will open automatically at `http://localhost:5173`

### Building

Build for production:
```bash
npm run build
```

### Preview

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/           # Reusable components
│   ├── Sidebar.jsx
│   ├── ProtectedRoute.jsx
│   └── *.css
├── contexts/             # React contexts
│   └── AuthContext.jsx
├── pages/                # Page components
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Attendance.jsx
│   ├── Salary.jsx
│   ├── Expense.jsx
│   ├── Documents.jsx
│   ├── Income.jsx
│   ├── Investments.jsx
│   ├── MySites.jsx
│   ├── Reports.jsx
│   ├── Profile.jsx
│   ├── Settings.jsx
│   └── Pages.css
├── App.jsx               # Main app component
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## Authentication

The app uses OTP-based authentication with mobile numbers:

1. User enters 10-digit mobile number
2. OTP is sent to the mobile number
3. User verifies with 4-digit OTP
4. User is logged in and can access all modules

**Note:** Current implementation is a mock. Replace with actual backend API calls in production.

## Features Overview

### Dashboard
- Quick overview of total income, expenses, salary, and investments
- Visual cards for key metrics

### Attendance
- Track employee attendance
- View daily attendance records
- Mark present/absent status

### Salary
- Manage employee salaries
- Track deductions and net salary
- View payment status

### Expense
- Log business expenses
- Categorize expenses
- Track spending patterns

### Documents
- Store important business documents
- Organize by document type
- Download documents as needed

### Income
- Track revenue streams
- View monthly and yearly income
- Detailed income source breakdown

### Investments
- Monitor investment portfolio
- Track investment returns
- View investment status

### My Sites
- Manage multiple business locations
- Store location details and addresses
- View active/inactive sites

### Reports
- Generate various business reports
- Monthly income, expense, and salary reports
- Profit & Loss statements

### My Profile
- View and edit profile information
- Update business details
- Manage contact information

### Settings
- Configure app preferences
- Enable/disable notifications
- Select language and currency

## Responsive Design

The application is fully responsive and works on:
- Desktop (1920px and above)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## Future Enhancements

- Backend API integration
- Real SMS OTP service
- Data persistence with database
- Advanced analytics and charts
- Export reports to PDF/Excel
- Multi-language support
- Dark mode
- Mobile app version

## License

This project is open source and available under the MIT License.
