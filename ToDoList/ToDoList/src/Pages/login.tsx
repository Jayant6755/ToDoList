import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  ListChecks,
  LockKeyhole,
  Sparkles,
  UserRound,
} from "lucide-react";
import {useNavigate} from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");


  interface LoginResponse {
    message?: string;
    user: {
      id: string;
      username?: string;
    };
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

  

    try {
      const res = await fetch("https://todolist-2-2akw.onrender.com/api/user/logkar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data: LoginResponse = await res.json();
      if (!res.ok) {
        setErrorMessage(data.message ?? "Login failed. Please try again.");
        return;
      }
      setName(data.user.username ?? "");
     

      setSuccessMessage(data.message ?? "Login successful.");
      
     
      setTimeout(() => {
        navigate(`/home/${data.user.id}`, { state: { username: data.user.username } });
      }, 1000);
    } catch (error) {
      console.error("Error logging in:", error);
      setErrorMessage("Unable to reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f4ef] px-4 py-10 text-[#25251f]">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#f3dfd1] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-[#e6e9db] opacity-80 blur-3xl" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_90px_-35px_rgba(54,48,38,0.28)] md:min-h-[640px] md:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#26382f] p-12 text-white md:flex lg:p-14">
          <div className="absolute -right-24 -top-16 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-2 h-44 w-44 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-[#71816b]/20 blur-2xl" />

          <div className="relative flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e6a483] text-[#26382f]">
              <ListChecks size={23} strokeWidth={2.2} />
            </div>
            <span className="text-lg font-semibold tracking-tight">daymark</span>
          </div>

          <div className="relative max-w-sm">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#e7d8c8]">
              <Sparkles size={14} />
              A little more focus, every day
            </div>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight lg:text-5xl">
              Make room for what matters.
            </h1>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/65">
              A calmer place to collect your thoughts, plan your day, and make
              steady progress.
            </p>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e6a483] text-[#26382f]">
                  <Check size={14} strokeWidth={3} />
                </div>
                <div>
                  <p className="text-sm font-medium">Small steps count.</p>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    Keep your next task close and your bigger goals in sight.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="relative text-xs text-white/40">
            A fresh start, one task at a time.
          </p>
        </section>

        <section className="flex items-center justify-center px-6 py-12 sm:px-12 md:px-10 lg:px-14">
          <div className="w-full max-w-sm">
            <div className="mb-10 flex items-center gap-3 md:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#26382f] text-[#f2b697]">
                <ListChecks size={21} strokeWidth={2.2} />
              </div>
              <span className="text-lg font-semibold tracking-tight">daymark</span>
            </div>

            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a06d53]">
                Welcome back
              </p>
              <h2 className="text-3xl font-semibold tracking-tight">
                Sign in to your space
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#77766e]">
                Pick up right where you left off.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-medium text-[#36362f]"
                >
                  Username
                </label>
                <div className="relative">
                  <UserRound
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#929087]"
                  />
                  <input
                    id="username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Your username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                    className="h-12 w-full rounded-xl border border-[#e7e4dc] bg-[#fdfcf9] pl-11 pr-4 text-sm outline-none transition placeholder:text-[#aaa89f] focus:border-[#9b745e] focus:ring-4 focus:ring-[#9b745e]/10"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-[#36362f]"
                  >
                    Password
                  </label>
                </div>
                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#929087]"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    className="h-12 w-full rounded-xl border border-[#e7e4dc] bg-[#fdfcf9] pl-11 pr-12 text-sm outline-none transition placeholder:text-[#aaa89f] focus:border-[#9b745e] focus:ring-4 focus:ring-[#9b745e]/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#929087] transition hover:bg-[#f1eee8] hover:text-[#45443d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b745e]"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#26382f] px-5 text-sm font-semibold text-white transition hover:bg-[#344a3e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26382f] active:scale-[0.99]"
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>

            {errorMessage && (
              <p role="alert" className="mt-4 text-center text-sm text-red-700">
                {errorMessage}
              </p>
            )}
            {successMessage && (
              <p aria-live="polite" className="mt-4 text-center text-sm text-green-700">
                {successMessage}
              </p>
            )}

            <p className="mt-8 text-center text-xs leading-5 text-[#99978e]">
              Your credentials are sent to the server to verify your sign-in.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;