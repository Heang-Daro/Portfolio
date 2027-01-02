import { Route, Routes } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout.jsx';
import { DashboardLayout } from '../layouts/DashboardLayout.jsx';
import { ProtectedRoute } from '../components/ProtectedRoute.jsx';
import { LandingPage } from '../pages/LandingPage.jsx';
import { LoginPage } from '../pages/LoginPage.jsx';
import { RegisterPage } from '../pages/RegisterPage.jsx';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage.jsx';
import { ResetPasswordPage } from '../pages/ResetPasswordPage.jsx';
import { VerifyEmailPage } from '../pages/VerifyEmailPage.jsx';
import { PublicPortfolioPage } from '../pages/PublicPortfolioPage.jsx';
import { DashboardPage } from '../pages/DashboardPage.jsx';
import { ProfileEditorPage } from '../pages/ProfileEditorPage.jsx';
import { EducationManagerPage } from '../pages/EducationManagerPage.jsx';
import { ExperienceManagerPage } from '../pages/ExperienceManagerPage.jsx';
import { SkillsManagerPage } from '../pages/SkillsManagerPage.jsx';
import { CertificatesManagerPage } from '../pages/CertificatesManagerPage.jsx';
import { ProjectsManagerPage } from '../pages/ProjectsManagerPage.jsx';
import { ResumeBuilderPage } from '../pages/ResumeBuilderPage.jsx';
import { ThemesPage } from '../pages/ThemesPage.jsx';
import { PortfolioPreviewPage } from '../pages/PortfolioPreviewPage.jsx';
import { QrCodePage } from '../pages/QrCodePage.jsx';
import { AnalyticsPage } from '../pages/AnalyticsPage.jsx';
import { ContactInboxPage } from '../pages/ContactInboxPage.jsx';
import { SettingsPage } from '../pages/SettingsPage.jsx';
import { NotFoundPage } from '../pages/NotFoundPage.jsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/:username" element={<PublicPortfolioPage />} />

      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="profile" element={<ProfileEditorPage />} />
          <Route path="education" element={<EducationManagerPage />} />
          <Route path="experience" element={<ExperienceManagerPage />} />
          <Route path="skills" element={<SkillsManagerPage />} />
          <Route path="certificates" element={<CertificatesManagerPage />} />
          <Route path="projects" element={<ProjectsManagerPage />} />
          <Route path="resumes" element={<ResumeBuilderPage />} />
          <Route path="themes" element={<ThemesPage />} />
          <Route path="preview" element={<PortfolioPreviewPage />} />
          <Route path="qr" element={<QrCodePage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="inbox" element={<ContactInboxPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
