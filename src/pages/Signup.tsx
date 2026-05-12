import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useMetaPixel } from "@/hooks/useMetaPixel";
import { Eye, EyeOff, Loader2, User, Mail, Phone, Lock, ShieldCheck, Sparkles, MapPin } from "lucide-react";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { GoogleLogo } from "@phosphor-icons/react";
import { z } from "zod";

const signupSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(80),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .regex(/^\d{10,11}$/, "Enter a valid Nigerian phone (10–11 digits)"),
  password: z
    .string()
    .min(8, "At least 8 characters")
    .regex(/[A-Za-z]/, "Must include a letter")
    .regex(/[0-9]/, "Must include a number"),
  confirmPassword: z.string(),
  terms: z.literal(true, { errorMap: () => ({ message: "Please accept the terms" }) }),
  dataConsent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm your consent to data collection" }),
  }),
}).refine((d) => d.password === d.confirmPassword, {
  path: ["confirmPassword"],
  message: "Passwords do not match",
});

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
  dataConsent: boolean;
};

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  terms: false,
  dataConsent: false,
};

const calcStrength = (pw: string) => {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw) && pw.length >= 10) score++;
  return Math.min(score, 3);
};

const Signup = () => {
  useSEO({
    title: "Create Account | Soteria Eye Clinic",
    description: "Join Soteria Eye Clinic for premium eye care and designer eyewear.",
    noindex: true,
  });
  const [searchParams] = useSearchParams();
  const invitedEmail = searchParams.get("email");

  const [form, setForm] = useState<FormState>({ ...initialState, email: invitedEmail || "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const { signUp } = useAuth();
  const { toast } = useToast();
  const { trackCompleteRegistration } = useMetaPixel();
  const navigate = useNavigate();

  useEffect(() => {
    if (invitedEmail) setForm((f) => ({ ...f, email: invitedEmail }));
  }, [invitedEmail]);

  const setField = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    const { error } = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (error) {
      setIsGoogleLoading(false);
      toast({ title: "Google Sign Up Failed", description: error.message, variant: "destructive" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const phoneDigits = form.phone.replace(/\D/g, "").replace(/^234/, "").replace(/^0/, "");
    const candidate = { ...form, phone: phoneDigits };
    const parsed = signupSchema.safeParse(candidate);

    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    const { data, error } = await signUp(parsed.data.email, parsed.data.password, parsed.data.fullName);
    if (error) {
      setIsLoading(false);
      toast({ title: "Signup Failed", description: error.message, variant: "destructive" });
      return;
    }

    // Persist phone to profile (best-effort)
    const userId = data?.user?.id;
    if (userId) {
      const e164 = `+234${phoneDigits}`;
      try {
        await supabase
          .from("profiles")
          .update({ phone_number: e164 })
          .eq("user_id", userId);
      } catch {
        /* non-fatal */
      }
    }

    trackCompleteRegistration();
    setIsLoading(false);
    toast({ title: "Welcome to Soteria!", description: "Let's personalize your experience." });
    navigate("/onboarding");
  };

  const strength = calcStrength(form.password);
  const strengthLabel = ["Too weak", "Fair", "Good", "Strong"][strength];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-20 lg:pt-24 pb-16">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-0 lg:gap-12 px-4 sm:px-6 lg:px-8">
          {/* Brand panel */}
          <aside className="relative hidden lg:flex rounded-3xl overflow-hidden gradient-hero text-primary-foreground p-10 xl:p-12 flex-col justify-between min-h-[640px] shadow-elegant">
            {/* Decorative lens motif */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-primary-foreground/10 blur-3xl" />
            <svg
              aria-hidden
              viewBox="0 0 200 100"
              className="pointer-events-none absolute right-8 bottom-8 w-72 opacity-15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="55" cy="50" r="38" />
              <circle cx="145" cy="50" r="38" />
              <line x1="93" y1="50" x2="107" y2="50" />
            </svg>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur px-3 py-1 text-xs font-medium tracking-wide uppercase">
                <Sparkles className="h-3.5 w-3.5" /> Soteria Eye Clinic
              </div>
              <h1 className="mt-6 font-display text-4xl xl:text-5xl leading-tight">
                Clearer vision.<br />
                <span className="text-accent">Sharper style.</span>
              </h1>
              <p className="mt-4 text-primary-foreground/80 max-w-md">
                Join thousands trusting Soteria for comprehensive eye care and designer eyewear,
                across our four Lagos locations.
              </p>
            </div>

            <ul className="relative z-10 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                Board-certified optometrists
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10">
                  <Sparkles className="h-4 w-4" />
                </span>
                40+ HMO partners accepted
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10">
                  <MapPin className="h-4 w-4" />
                </span>
                4 clinic locations across Lagos
              </li>
            </ul>
          </aside>

          {/* Form card */}
          <div className="appear visible">
            <div className="bg-card border rounded-3xl shadow-elegant p-6 sm:p-10">
              <div className="mb-6">
                <h2 className="font-display text-3xl">
                  {invitedEmail ? "Complete your registration" : "Create your account"}
                </h2>
                <p className="text-sm text-muted-foreground mt-2">
                  {invitedEmail
                    ? "You've been invited to join the team."
                    : "Premium eye care and designer eyewear, personalized for you."}
                </p>
              </div>

              {!invitedEmail && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-11"
                    onClick={handleGoogleSignIn}
                    disabled={isLoading || isGoogleLoading}
                  >
                    {isGoogleLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <GoogleLogo weight="bold" className="mr-2 h-4 w-4" />
                    )}
                    Continue with Google
                  </Button>
                  <div className="relative my-5">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase tracking-wider">
                      <span className="bg-card px-3 text-muted-foreground">or with email</span>
                    </div>
                  </div>
                </>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <p className="text-xs text-muted-foreground -mb-1">
                  Fields marked <span className="text-destructive font-semibold">*</span> are required for booking and clinical follow-up.
                </p>

                {/* Full name */}
                <div className="space-y-1.5">
                  <Label htmlFor="fullName">Full name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Doe"
                      className="h-11 pl-10 focus-glow"
                      value={form.fullName}
                      onChange={(e) => setField("fullName", e.target.value)}
                      disabled={isLoading || isGoogleLoading}
                      aria-invalid={!!errors.fullName}
                    />
                  </div>
                  {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label htmlFor="email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative rounded-md ring-1 ring-primary/20">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      aria-required="true"
                      className={`h-11 pl-10 focus-glow ${invitedEmail ? "bg-muted" : ""}`}
                      value={form.email}
                      onChange={(e) => setField("email", e.target.value)}
                      disabled={isLoading || isGoogleLoading || !!invitedEmail}
                      readOnly={!!invitedEmail}
                      aria-invalid={!!errors.email}
                    />
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Required — used to confirm your appointments and send results.
                  </p>
                  {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <Label htmlFor="phone">
                    Phone <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative flex rounded-md ring-1 ring-primary/20">
                    <span className="inline-flex items-center gap-1.5 rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground">
                      <Phone className="h-3.5 w-3.5" /> +234
                    </span>
                    <Input
                      id="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder="80 1234 5678"
                      required
                      aria-required="true"
                      className="h-11 rounded-l-none focus-glow"
                      value={form.phone}
                      onChange={(e) => setField("phone", e.target.value.replace(/[^\d\s]/g, ""))}
                      disabled={isLoading || isGoogleLoading}
                      aria-invalid={!!errors.phone}
                    />
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Required — for appointment reminders via SMS/WhatsApp and clinical follow-up.
                  </p>
                  {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      className="h-11 pl-10 pr-10 focus-glow"
                      value={form.password}
                      onChange={(e) => setField("password", e.target.value)}
                      disabled={isLoading || isGoogleLoading}
                      aria-invalid={!!errors.password}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {form.password && (
                    <div className="flex items-center gap-2 pt-1">
                      <div className="flex gap-1 flex-1">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className={`h-1.5 flex-1 rounded-full transition-colors ${
                              strength > i
                                ? strength === 1
                                  ? "bg-destructive"
                                  : strength === 2
                                  ? "bg-accent"
                                  : "bg-primary"
                                : "bg-muted"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground w-14 text-right">{strengthLabel}</span>
                    </div>
                  )}
                  {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                </div>

                {/* Confirm password */}
                <div className="space-y-1.5">
                  <Label htmlFor="confirmPassword">Confirm password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Re-enter password"
                      className="h-11 pl-10 focus-glow"
                      value={form.confirmPassword}
                      onChange={(e) => setField("confirmPassword", e.target.value)}
                      disabled={isLoading || isGoogleLoading}
                      aria-invalid={!!errors.confirmPassword}
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-xs text-destructive">{errors.confirmPassword}</p>
                  )}
                </div>

                {/* Terms */}
                <div className="flex items-start gap-2.5 pt-1">
                  <Checkbox
                    id="terms"
                    checked={form.terms}
                    onCheckedChange={(c) => setField("terms", c === true)}
                    className="mt-0.5"
                  />
                  <label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed">
                    I agree to Soteria's{" "}
                    <Link to="/terms" className="text-primary hover:underline">Terms</Link> and{" "}
                    <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
                  </label>
                </div>
                {errors.terms && <p className="text-xs text-destructive">{errors.terms}</p>}

                {/* Data collection & processing consent */}
                <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Checkbox
                      id="dataConsent"
                      checked={form.dataConsent}
                      onCheckedChange={(c) => setField("dataConsent", c === true)}
                      className="mt-0.5"
                    />
                    <label htmlFor="dataConsent" className="text-xs text-foreground leading-relaxed">
                      <span className="font-semibold block mb-1.5">
                        Data collection &amp; processing consent <span className="text-destructive">*</span>
                      </span>
                      <span className="text-muted-foreground">
                        I consent to Soteria Eye Clinic collecting and processing the personal and
                        health-related information I provide (including my name, email, phone number,
                        appointment history, and clinical records) for the purposes of:
                      </span>
                      <ul className="list-disc pl-5 mt-1.5 space-y-0.5 text-muted-foreground">
                        <li>booking and managing my eye-care appointments,</li>
                        <li>sending appointment reminders and clinical results via email, SMS or WhatsApp,</li>
                        <li>processing HMO/insurance claims where applicable, and</li>
                        <li>improving the services Soteria provides to me.</li>
                      </ul>
                      <span className="block mt-2 text-muted-foreground">
                        My data will be handled in line with Soteria's{" "}
                        <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>{" "}
                        and the Nigeria Data Protection Act. I understand I can withdraw consent or
                        request deletion at any time by contacting Soteria.
                      </span>
                    </label>
                  </div>
                  {errors.dataConsent && (
                    <p className="text-xs text-destructive pl-7">{errors.dataConsent}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  className="w-full h-12 text-base"
                  disabled={isLoading || isGoogleLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    "Create account"
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm">
                <span className="text-muted-foreground">Already have an account? </span>
                <Link to="/login" className="text-primary font-medium hover:underline">
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Signup;
