import { useState, useEffect } from 'react';
import { templateService } from '../services/templateService';
import { certificateService } from '../services/certificateService';
import type { Certificate, Template } from '../types';

export function DashboardPage() {
  const [stats, setStats] = useState({
    totalTemplates: 0,
    activeTemplates: 0,
    totalCertificates: 0,
    completedCertificates: 0,
    pendingCertificates: 0,
    failedCertificates: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        const [templates, certificates] = await Promise.all([
          templateService.getAll(),
          certificateService.getAll(),
        ]);

        const activeTemplates = templates.filter((t: Template) => t.status === 'ACTIVE').length;
        const completedCertificates = certificates.filter(
          (certificate: Certificate) => certificate.status === 'COMPLETED',
        ).length;
        const pendingCertificates = certificates.filter(
          (certificate: Certificate) => certificate.status === 'PENDING',
        ).length;
        const failedCertificates = certificates.filter(
          (certificate: Certificate) => certificate.status === 'FAILED',
        ).length;

        setStats({
          totalTemplates: templates.length,
          activeTemplates,
          totalCertificates: certificates.length,
          completedCertificates,
          pendingCertificates,
          failedCertificates,
        });
      } catch (error) {
        console.error('Error cargando estadísticas:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Bienvenido al panel de administración de certificados</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard
          label="Plantillas Totales"
          value={stats.totalTemplates}
          icon="📋"
          color="#667eea"
        />
        <StatCard
          label="Plantillas Activas"
          value={stats.activeTemplates}
          icon="✅"
          color="#4caf50"
        />
        <StatCard
          label="Certificados Totales"
          value={stats.totalCertificates}
          icon="🎓"
          color="#ff9800"
        />
        <StatCard
          label="Completados"
          value={stats.completedCertificates}
          icon="✓"
          color="#4caf50"
        />
        <StatCard
          label="Pendientes"
          value={stats.pendingCertificates}
          icon="⏳"
          color="#ff9800"
        />
        <StatCard
          label="Errores"
          value={stats.failedCertificates}
          icon="✗"
          color="#f44336"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Acciones Rápidas</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-lg border border-gray-200 p-5 bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-900">📋 Gestionar Plantillas</h3>
            <p className="text-gray-600 mt-2 mb-4">Crea, edita y elimina plantillas de certificados</p>
            <a href="/admin/templates" className="inline-flex px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors font-medium">
              Ir a Plantillas
            </a>
          </div>

          <div className="rounded-lg border border-gray-200 p-5 bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-900">🎓 Ver Certificados</h3>
            <p className="text-gray-600 mt-2 mb-4">Consulta el historial de certificados generados y sus estados</p>
            <a href="/admin/certificates" className="inline-flex px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors font-medium">
              Ir a Certificados
            </a>
          </div>
        </div>
      </div>

      {loading && <div className="rounded-lg bg-blue-50 text-blue-700 px-4 py-3 border border-blue-200">Cargando estadísticas...</div>}
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number;
  icon: string;
  color: string;
}

function StatCard({ label, value, icon, color }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-t-4 border-gray-200 p-4" style={{ borderTopColor: color }}>
      <div className="flex items-center gap-3">
        <div className="text-2xl">{icon}</div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-600">{label}</p>
        </div>
      </div>
    </div>
  );
}
