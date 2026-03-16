import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { EditorPage } from './pages/EditorPage';
import { Sidebar } from './components/Sidebar/Sidebar';

export function Router() {
  return (
    <BrowserRouter>
      <Sidebar>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/admin" element={<DashboardPage />} />
          <Route path="/admin/templates" element={<TemplatesPage />} />
          <Route path="/admin/certificates/new" element={<EditorPage />} />
          <Route path="/admin/certificates" element={<CertificatesPage />} />
        </Routes>
      </Sidebar>
    </BrowserRouter>
  );
}
