import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">404 Página No Encontrada</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Enlace no encontrado o fuera de servicio. Lo sentimos, el recurso o la información que solicitas no se encuentra disponible actualmente. Por favor, verifica la dirección URL o regresa a nuestro portal principal para continuar gestionando tu infraestructura tecnológica con nosotros.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
