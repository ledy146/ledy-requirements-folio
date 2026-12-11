import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <main className="shell flex min-h-screen flex-col items-start justify-center">
      <h1 className="text-4xl font-semibold">Esta página no existe</h1>
      <p className="mt-3 text-muted-foreground">Puede que el enlace esté mal escrito o haya cambiado.</p>
      <a href="/" className="mt-6 font-medium text-primary underline underline-offset-4">
        Ir al inicio
      </a>
    </main>
  );
};

export default NotFound;
