import { useEffect, useRef } from 'react';

interface CertificateCanvasProps {
  width: number;
  height: number;
  backgroundImage?: string;
  onFieldsChange?: (fields: Record<string, string>) => void;
}

export function CertificateCanvas({
  width,
  height,
  backgroundImage,
  onFieldsChange,
}: CertificateCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fabricCanvasRef = useRef<any>(null);

  useEffect(() => {
    const canvasElement = canvasRef.current;
    if (!canvasElement) return;

    let cancelled = false;

    // Limpieza defensiva: evita "canvas already initialized"
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.dispose();
      fabricCanvasRef.current = null;
    }

    // Importar fabric de forma dinámica para evitar problemas de tipado
    import('fabric').then(({ Canvas, Image: FabricImage }) => {
      if (cancelled) return;

      // Inicializar canvas
      const canvasInstance = new Canvas(canvasElement, {
        width,
        height,
        backgroundColor: '#f0f0f0',
      });
      fabricCanvasRef.current = canvasInstance;

      // Cargar imagen de fondo si existe
      if (backgroundImage) {
        FabricImage.fromURL(backgroundImage).then((img: any) => {
          if (cancelled) return;
          const canvas = fabricCanvasRef.current;
          if (canvas) {
            img.scaleToWidth(width);
            canvas.backgroundImage = img;
            canvas.renderAll();
          }
        });
      }
    });

    return () => {
      cancelled = true;
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose();
        fabricCanvasRef.current = null;
      }
    };
  }, [width, height, backgroundImage]);

  // Agregar campo de texto
  const addTextField = (fieldName: string) => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    import('fabric').then(({ Textbox }) => {
      const text = new Textbox(fieldName, {
        left: 50,
        top: 50,
        fontSize: 16,
        fill: '#000000',
        editable: true,
        width: 200,
      });

      canvas.add(text);
      canvas.renderAll();
    });
  };

  // Obtener datos de campos
  const getFieldsData = (): Record<string, string> => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return {};

    const fieldsData: Record<string, string> = {};
    const objects = canvas.getObjects();
    objects.forEach((obj: any, index: number) => {
      if (obj.type === 'textbox') {
        fieldsData[`field_${index}`] = obj.text || '';
      }
    });

    return fieldsData;
  };

  // Limpiar canvas
  const clearCanvas = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;
    const objects = canvas.getObjects();
    objects.forEach((obj: any) => canvas.remove(obj));
    canvas.renderAll();
  };

  return (
    <div className="space-y-4">
      <div className="overflow-auto rounded-lg border border-gray-300 bg-gray-50 p-3">
        <canvas ref={canvasRef} className="max-w-full rounded border border-gray-200 shadow-sm bg-white" />
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => addTextField('Nuevo Campo')} className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors text-sm font-medium">
          Agregar Texto
        </button>
        <button
          type="button"
          onClick={() => {
            const data = getFieldsData();
            onFieldsChange?.(data);
          }}
          className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-800 transition-colors text-sm font-medium"
        >
          Obtener Datos
        </button>
        <button type="button" onClick={clearCanvas} className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors text-sm font-medium">
          Limpiar
        </button>
      </div>
    </div>
  );
}
