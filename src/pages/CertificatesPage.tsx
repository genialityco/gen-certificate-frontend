import { useState, useEffect } from 'react';
import { certificateService } from '../services/certificateService';
import { templateService } from '../services/templateService';
import { CertificateViewer } from '../components/CertificateViewer/CertificateViewer';
import type { Certificate } from '../types';
import { API_BASE_URL } from '../services/api';

export function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [templateNamesById, setTemplateNamesById] = useState<Record<string, string>>({});
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [selectedEvent, setSelectedEvent] = useState('ALL');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  useEffect(() => {
    loadCertificates();
  }, []);

  const loadCertificates = async () => {
    try {
      setLoading(true);
      setError(null);
      const [certificatesData, templatesData] = await Promise.all([
        certificateService.getAll(),
        templateService.getAll(),
      ]);

      const namesMap = templatesData.reduce<Record<string, string>>((acc, template) => {
        acc[template._id] = template.name;
        return acc;
      }, {});

      setTemplateNamesById(namesMap);
      setCertificates(certificatesData);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al cargar certificados');
    } finally {
      setLoading(false);
    }
  };

  const eventOptions = Array.from(
    new Set(Object.values(templateNamesById).filter(Boolean)),
  ).sort((a, b) => a.localeCompare(b, 'es'));

  const filteredCertificates = certificates.filter((cert) => {
    const templateName = templateNamesById[cert.templateId] || '';
    const certDate = cert.createdAt ? new Date(cert.createdAt) : null;

    if (selectedStatus !== 'ALL' && cert.status !== selectedStatus) {
      return false;
    }

    if (selectedEvent !== 'ALL' && templateName !== selectedEvent) {
      return false;
    }

    if (dateFrom) {
      const from = new Date(`${dateFrom}T00:00:00`);
      if (!certDate || certDate < from) {
        return false;
      }
    }

    if (dateTo) {
      const to = new Date(`${dateTo}T23:59:59`);
      if (!certDate || certDate > to) {
        return false;
      }
    }

    return true;
  });

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; colors: string }> = {
      PENDING: { label: 'Pendiente', colors: 'bg-yellow-100 text-yellow-800' },
      COMPLETED: { label: 'Completado', colors: 'bg-green-100 text-green-800' },
      FAILED: { label: 'Error', colors: 'bg-red-100 text-red-800' },
    };

    const statusInfo = statusMap[status] || {
      label: status,
      colors: 'bg-gray-100 text-gray-800',
    };

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${statusInfo.colors}`}>
        {statusInfo.label}
      </span>
    );
  };

  const formatDate = (dateInput: string | Date | undefined) => {
    if (!dateInput) return '-';
    try {
      const dateStr = typeof dateInput === 'string' ? dateInput : dateInput.toISOString();
      const date = new Date(dateStr);
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return typeof dateInput === 'string' ? dateInput : '-';
    }
  };

  const getCertificateViewUrl = (certificateId: string) =>
    `${API_BASE_URL}/api/v1/certificates/${certificateId}/view`;

  const getCertificateDownloadUrl = (certificateId: string) =>
    `${API_BASE_URL}/api/v1/certificates/${certificateId}/download`;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Historial de Certificados</h1>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Evento</label>
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          >
            <option value="ALL">Todos</option>
            {eventOptions.map((eventName) => (
              <option key={eventName} value={eventName}>
                {eventName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          >
            <option value="ALL">Todos</option>
            <option value="PENDING">Pendiente</option>
            <option value="COMPLETED">Completado</option>
            <option value="FAILED">Error</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Desde</label>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hasta</label>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={() => {
              setSelectedEvent('ALL');
              setSelectedStatus('ALL');
              setDateFrom('');
              setDateTo('');
            }}
            className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Limpiar filtros
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700">
          {error}
        </div>
      )}

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Certificates List */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Certificados Generados ({filteredCertificates.length})
          </h2>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <p className="text-gray-500">Cargando certificados...</p>
            </div>
          ) : filteredCertificates.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-2xl mb-2">📜</p>
              <p className="text-gray-600">No hay certificados registrados</p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="w-full">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Plantilla</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Fecha</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Estado</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredCertificates.map((cert) => (
                    <tr key={cert._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-700 font-medium">
                        {templateNamesById[cert.templateId] || 'Plantilla no encontrada'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {formatDate(cert.createdAt)}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {getStatusBadge(cert.status)}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <button
                          onClick={() => setSelectedCert(cert)}
                          className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-md hover:from-purple-700 hover:to-purple-800 transition-all font-semibold text-sm"
                        >
                          👁️ Ver
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Certificate Details */}
        {selectedCert && (
          <div className="lg:col-span-1 bg-gray-50 rounded-lg border-l-4 border-purple-600 p-4 max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Detalles</h2>
              <button
                onClick={() => setSelectedCert(null)}
                className="text-2xl text-gray-600 hover:text-gray-900 font-bold"
              >
                ✕
              </button>
            </div>

            <CertificateViewer
              certificate={selectedCert}
              userData={selectedCert.data}
              certificateImage={
                selectedCert.status === 'COMPLETED'
                  ? getCertificateViewUrl(selectedCert._id)
                  : undefined
              }
            />

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
                Información
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1">
                    ID Certificado
                  </label>
                  <code className="block bg-white px-3 py-2 rounded border border-gray-200 text-xs text-gray-700 break-all">
                    {selectedCert._id}
                  </code>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1">
                    ID Plantilla
                  </label>
                  <code className="block bg-white px-3 py-2 rounded border border-gray-200 text-xs text-gray-700 break-all">
                    {selectedCert.templateId}
                  </code>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1">
                    Estado
                  </label>
                  <div className="bg-white px-3 py-2 rounded border border-gray-200">
                    {getStatusBadge(selectedCert.status)}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1">
                    Formato
                  </label>
                  <p className="bg-white px-3 py-2 rounded border border-gray-200 text-sm text-gray-700">
                    {selectedCert.format || '-'}
                  </p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1">
                    Creado
                  </label>
                  <p className="bg-white px-3 py-2 rounded border border-gray-200 text-sm text-gray-700">
                    {formatDate(selectedCert.createdAt)}
                  </p>
                </div>

                {selectedCert.status === 'COMPLETED' && (
                  <div>
                    <a
                      href={getCertificateDownloadUrl(selectedCert._id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 w-full justify-center bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all font-semibold text-sm"
                    >
                      📥 Descargar
                    </a>
                  </div>
                )}

                {selectedCert.data && Object.keys(selectedCert.data).length > 0 && (
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide block mb-1">
                      Datos
                    </label>
                    <pre className="bg-white px-3 py-2 rounded border border-gray-200 text-xs text-gray-700 overflow-auto max-h-48">
                      {JSON.stringify(selectedCert.data, null, 2)}
                    </pre>
                  </div>
                )}

                {selectedCert.errorMessage && (
                  <div>
                    <label className="text-xs font-semibold text-red-600 uppercase tracking-wide block mb-1">
                      Error
                    </label>
                    <p className="bg-red-50 px-3 py-2 rounded border border-red-200 text-sm text-red-700">
                      {selectedCert.errorMessage}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
