import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-slate-800">Iniciar sesión</h1>
            <p className="mt-2 text-sm text-slate-500">Ingresa tus credenciales para continuar</p>
          </div>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}