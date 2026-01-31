# Quick Reference Guide

## 🚀 Start Development

```bash
cd "d:\New folder\vyapar-frontend"
npm run dev
```

Auto-opens at: **http://localhost:5173**

---

## 🧪 Test Login

**Mobile Number:** 9876543210 (any 10-digit)  
**OTP:** 1234 (any 4-digit)

---

## 📱 Available Modules After Login

Click on any module in the sidebar:

| Shortcut | Module | Path |
|----------|--------|------|
| 📊 | Dashboard | `/dashboard` |
| ✓ | Attendance | `/attendance` |
| 💰 | Salary | `/salary` |
| 💸 | Expense | `/expense` |
| 📄 | Documents | `/documents` |
| 📈 | Income | `/income` |
| 🏦 | Investments | `/investments` |
| 📍 | My Sites | `/my-sites` |
| 📋 | Reports | `/reports` |
| 👤 | My Profile | `/profile` |
| ⚙️ | Settings | `/settings` |

---

## 📂 Important Files to Edit

### Add API Connection
- **File:** `src/contexts/AuthContext.jsx`
- **Function:** `loginWithMobile()`
- Replace mock logic with API calls

### Customize Colors
- **File:** `src/pages/Login.css`
- **Colors:** Lines 8-9
- Modify gradient and theme colors

### Add New Module
1. Create page in `src/pages/ModuleName.jsx`
2. Import in `src/App.jsx`
3. Add route in `App.jsx`
4. Add menu item in `src/components/Sidebar.jsx`

### Edit Dashboard Cards
- **File:** `src/pages/Dashboard.jsx`
- Add/modify cards, metrics, data

### Change Sidebar Menu
- **File:** `src/components/Sidebar.jsx`
- Edit `menuItems` array (line 23)

---

## 🛠 Build & Deploy

### Build for Production
```bash
npm run build
```

Creates optimized `dist/` folder

### Preview Production Build
```bash
npm run preview
```

Test build locally before deployment

### Deploy to Hosting
1. Build: `npm run build`
2. Upload `dist/` folder to hosting
3. Configure server for SPA routing

---

## 📁 File Structure Quick Reference

```
src/
├── App.jsx              ← Routing setup
├── main.jsx             ← Entry point
├── index.css            ← Global styles
│
├── contexts/
│   └── AuthContext.jsx  ← Auth logic
│
├── components/
│   ├── Sidebar.jsx      ← Navigation
│   └── ProtectedRoute.jsx ← Auth guard
│
└── pages/
    ├── Login.jsx        ← Login page
    ├── Dashboard.jsx    ← Dashboard
    ├── Attendance.jsx   ← Attendance
    ├── Salary.jsx       ← Salary
    ├── Expense.jsx      ← Expense
    ├── Documents.jsx    ← Documents
    ├── Income.jsx       ← Income
    ├── Investments.jsx  ← Investments
    ├── MySites.jsx      ← My Sites
    ├── Reports.jsx      ← Reports
    ├── Profile.jsx      ← Profile
    ├── Settings.jsx     ← Settings
    └── Pages.css        ← All pages styles
```

---

## 🎨 Color Palette

| Color | Code | Usage |
|-------|------|-------|
| Primary | `#667eea` | Buttons, headers, accents |
| Secondary | `#764ba2` | Gradient end, hover states |
| Background | `#f5f7fa` | Page background |
| Surface | `#ffffff` | Cards, modals |
| Text | `#333333` | Primary text |
| Muted | `#666666` | Secondary text |
| Border | `#dddddd` | Dividers, borders |

---

## 💻 VS Code Extensions Recommended

- **ES7+ React/Redux/React-Native snippets**
- **Prettier - Code formatter**
- **ESLint**
- **Thunder Client** (for API testing)
- **REST Client**

---

## 🔧 Troubleshooting

### Port 5173 Already in Use
```bash
# Change port in vite.config.js or kill process
# Kill on Windows:
netstat -ano | findstr :5173
taskkill /PID [PID] /F
```

### Module Not Found Error
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
```

### ESLint Errors
```bash
# Run linter
npm run lint

# Auto-fix issues
npx eslint src --fix
```

### Hot Module Replacement Not Working
- Restart dev server: `npm run dev`
- Check that file syntax is correct

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main documentation |
| `SETUP.md` | Setup instructions |
| `PROJECT_SUMMARY.md` | Project overview |
| `QUICK_REFERENCE.md` | This file |
| `package.json` | Dependencies |
| `vite.config.js` | Build configuration |

---

## 🚀 Environment Variables (if needed)

Create `.env` file in root:
```
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Vyapar
VITE_MODE=development
```

Access in code:
```javascript
import.meta.env.VITE_API_URL
```

---

## 📊 Performance Tips

- Code splitting: React Router handles this
- Lazy loading: Use `React.lazy()`
- Image optimization: Compress images
- CSS: Minified automatically in build
- JavaScript: Tree-shaking enabled by Vite

---

## 🤝 Git Commands

```bash
# Initial setup (already done)
git init
git add .
git commit -m "Initial commit"

# Daily usage
git add .
git commit -m "Description"
git push origin main
```

---

## 📞 Support Resources

- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev
- React Router: https://reactrouter.com
- MDN Web Docs: https://developer.mozilla.org
- Stack Overflow: https://stackoverflow.com

---

## ✅ Checklist for Production

- [ ] Replace mock authentication with real API
- [ ] Add environment variables
- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Error handling and logging
- [ ] Security audit
- [ ] Load testing
- [ ] Backup and recovery plan
- [ ] Monitoring setup
- [ ] Documentation complete

---

**Last Updated:** January 31, 2026  
**Version:** 1.0.0  
**Status:** ✅ Ready for Development
