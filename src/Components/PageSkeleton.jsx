import logo from "../assets/logo.png";

export function PageSkeleton({ full = false }) {
  return (
    <div
      className={`w-full flex flex-col items-center justify-center gap-6 px-4 py-16 ${
        full ? "min-h-[60vh]" : ""
      }`}
      role="status"
      aria-label="Cargando contenido"
    >
      <img
        src={logo}
        alt=""
        className="h-16 w-16 animate-pulse opacity-60"
        aria-hidden="true"
      />
      <div className="w-full max-w-md space-y-3">
        <div className="mx-auto h-4 w-3/4 animate-pulse rounded-full bg-gray-200" />
        <div className="mx-auto h-4 w-1/2 animate-pulse rounded-full bg-gray-200" />
        <div className="mx-auto h-4 w-2/3 animate-pulse rounded-full bg-gray-200" />
      </div>
    </div>
  );
}

export default PageSkeleton;
