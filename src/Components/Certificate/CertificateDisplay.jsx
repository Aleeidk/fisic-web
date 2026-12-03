import { useEffect, useState } from "react";
import { Card, Typography, Button } from "@material-tailwind/react";
import { useParams, useNavigate } from "react-router-dom";
import { container } from "../../composition/container.js";

export function CertificateDisplay() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!code) {
      setLoading(false);
      navigate("/Principal");
      return;
    }
    const verify = container.verifyCertificate.execute({ code });
    verify
      .then((result) => {
        if (result.exists) {
          setCertificate(result);
        } else {
          navigate("/Principal");
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        navigate("/Principal");
      });
  }, [code, navigate]);

  if (loading || !certificate) {
    return (
      <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-8">
        <Typography variant="h3" color="blue-gray" className="mb-6">
          Certificado
        </Typography>
        <Typography color="gray" className="text-base mb-4">
          Validando certificado...
        </Typography>
      </Card>
    );
  }

  return (
    <>
      <style>
        {`
          @page { margin: 1.5cm; }
          @media print {
            body * { visibility: hidden; }
            .print-certificate, .print-certificate * { visibility: visible; }
            .print-certificate {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              margin: 0;
              box-shadow: none;
            }
          }
        `}
      </style>
      <Card className="print-certificate mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-8">
        <Typography variant="h3" color="blue-gray" className="mb-6">
          Certificado de Finalización
        </Typography>
        <div className="mb-6">
          <Typography color="blue-gray" className="text-xl font-bold">
            {certificate.name}
          </Typography>
          <Typography color="gray" className="text-base mb-2">
            {certificate.date}
          </Typography>
          <Typography color="gray" className="text-base mb-2">
            Calificación: {certificate.grade}
            {certificate.required ? ` de ${certificate.required} para aprobar` : ""}
          </Typography>
        </div>
        <Typography color="blue-gray" className="mb-4">
          Código de verificación: {certificate.code}
        </Typography>
        <Typography color="gray" className="text-sm mb-6">
          Ruta: Ruta de Física
        </Typography>
        <Button
          onClick={() => window.print()}
          className="print:hidden bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 w-full"
        >
          Imprimir certificado
        </Button>
        <Button
          onClick={() => navigate("/Principal")}
          className="print:hidden bg-gray-200 hover:bg-gray-300 text-slate-800 font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out w-full mt-4"
        >
          Volver al inicio
        </Button>
      </Card>
    </>
  );
}

export default CertificateDisplay;
