import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { Home } from './pages/Home';
import { AllNotes } from './pages/AllNotes';
import { UploadNotes } from './pages/UploadNotes';
import { Academics } from './pages/Academics';
import { Routines } from './pages/Routines';
import { Syllabus } from './pages/Syllabus';
import { Announcements } from './pages/Announcements';
import { Others } from './pages/Others';
import { BuyCredits } from './pages/BuyCredits';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ForgotPassword } from './pages/ForgotPassword';
import { Profile } from './pages/Profile';
import { EditProfile } from './pages/EditProfile';
import { Settings } from './pages/Settings';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminsList } from './pages/AdminsList';
import { ManageUsers } from './pages/ManageUsers';
import { ManageNotes } from './pages/ManageNotes';
import { EditNote } from './pages/EditNote';
import { VerifyPayments } from './pages/VerifyPayments';

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-200">
            <Navbar />
            <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <Routes>
                {/* Home & Notes */}
                <Route path="/" element={<Home />} />
                <Route path="/notes-landing" element={<Home />} />
                <Route path="/all-notes" element={<AllNotes />} />
                <Route path="/upload" element={<UploadNotes />} />

                {/* Academics Hub */}
                <Route path="/academics" element={<Academics />} />
                <Route path="/academics/routines" element={<Routines />} />
                <Route path="/academics/syllabus" element={<Syllabus />} />
                <Route path="/academics/announcements" element={<Announcements />} />
                <Route path="/academics/others" element={<Others />} />

                {/* Credits & Auth */}
                <Route path="/buy-credits" element={<BuyCredits />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* User Account */}
                <Route path="/profile" element={<Profile />} />
                <Route path="/edit-profile" element={<EditProfile />} />
                <Route path="/settings" element={<Settings />} />

                {/* Admin Control Panel */}
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/admins-list" element={<AdminsList />} />
                <Route path="/admin/manage-users" element={<ManageUsers />} />
                <Route path="/admin/manage-notes" element={<ManageNotes />} />
                <Route path="/admin/edit-note/:id" element={<EditNote />} />
                <Route path="/admin/verify-payments" element={<VerifyPayments />} />

                {/* Catch all redirect to home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
