import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { useNavigate, Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Loader2,
  LogIn,
  Clock,
  Phone,
  ShieldCheck,
  CalendarPlus,
  Eye,
  Stethoscope,
  Baby,
  Droplet,
  Activity,
  UserCircle2,
  CalendarDays,
  User,
  UserPlus,
} from "lucide-react";
import { useBranches } from "@/hooks/useBranches";
import { useCreateAppointment, type Appointment } from "@/hooks/useAppointments";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";
import { useUserRole } from "@/hooks/useUserRole";
import { useMetaPixel } from "@/hooks/useMetaPixel";
import { canBookAppointments } from "@/lib/permissions";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { downloadIcs } from "@/lib/ics";

const SERVICES = [
  { value: "comprehensive_eye_exam", label: "Comprehensive Eye Exam", duration: 45, icon: Eye, blurb: "Full vision check, refraction & ocular health" },
  { value: "contact_lens_fitting", label: "Contact Lens Fitting", duration: 30, icon: UserCircle2, blurb: "Personalised fitting & trial lenses" },
  { value: "pediatric_eye_exam", label: "Pediatric Eye Exam", duration: 45, icon: Baby, blurb: "Child-friendly assessment & screening" },
  { value: "diabetic_eye_screening", label: "Diabetic Eye Screening", duration: 30, icon: Droplet, blurb: "Retinal imaging for diabetic patients" },
  { value: "glaucoma_testing", label: "Glaucoma Testing", duration: 30, icon: Activity, blurb: "IOP measurement & nerve assessment" },
  { value: "specialty_consultation", label: "Specialty Consultation", duration: 60, icon: Stethoscope, blurb: "Talk to one of our specialists" },
] as const;

const TIME_SLOTS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

const STEP_LABELS = ["Branch", "Service", "Date & Time", "Review"];

const formatTimeSlot = (time: string) => {
  const [hours] = time.split(":");
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour > 12 ? hour - 12 : hour;
  return `${displayHour}:00 ${ampm}`;
};

const morningSlots = TIME_SLOTS.filter((t) => parseInt(t, 10) < 12);
const afternoonSlots = TIME_SLOTS.filter((t) => parseInt(t, 10) >= 12);

const BookingHero = () => (
  <aside className="lg:sticky lg:top-28 self-start rounded-2xl overflow-hidden gradient-hero text-primary-foreground p-8 shadow-xl">
    <Badge variant="secondary" className="bg-primary-foreground/15 text-primary-foreground border-0 mb-4">
      Eye Care Booking
    </Badge>
    <h2 className="font-display text-3xl lg:text-4xl font-bold leading-tight mb-3">
      Your Total Eye Care, Our Responsibility
    </h2>
    <p className="text-primary-foreground/80 mb-8">
      Book a visit at any Soteria branch in just a few steps. Confirmation lands in your inbox instantly.
    </p>

    <div className="grid grid-cols-3 gap-3 mb-8">
      {[
        { value: "15+", label: "Years" },
        { value: "7", label: "Branches" },
        { value: "40+", label: "HMO Partners" },
      ].map((s) => (
        <div key={s.label} className="text-center bg-primary-foreground/10 rounded-xl py-3 backdrop-blur-sm">
          <div className="font-display text-2xl font-bold">{s.value}</div>
          <div className="text-xs text-primary-foreground/75">{s.label}</div>
        </div>
      ))}
    </div>

    <div className="flex items-start gap-3 p-4 rounded-xl bg-primary-foreground/10 border border-primary-foreground/15">
      <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
      <div className="text-sm">
        <p className="font-medium">Need help booking?</p>
        <a href="tel:08063363506" className="text-primary-foreground/80 hover:text-primary-foreground underline underline-offset-2">
          Call 0806 336 3506
        </a>
      </div>
    </div>
  </aside>
);

const ProgressBar = ({ step }: { step: number }) => (
  <div className="mb-8">
    <div className="grid grid-cols-4 gap-2 mb-3">
      {STEP_LABELS.map((_, i) => {
        const s = i + 1;
        const done = step > s;
        const active = step === s;
        return (
          <div
            key={s}
            className={cn(
              "h-1.5 rounded-full transition-all",
              done || active ? "bg-primary" : "bg-muted",
            )}
          />
        );
      })}
    </div>
    <div className="grid grid-cols-4 gap-2 text-[11px] sm:text-xs">
      {STEP_LABELS.map((label, i) => {
        const s = i + 1;
        const done = step > s;
        const active = step === s;
        return (
          <div
            key={label}
            className={cn(
              "flex items-center gap-1.5 font-medium",
              active ? "text-primary" : done ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {done ? (
              <CheckCircle className="h-3.5 w-3.5 text-primary" />
            ) : (
              <span
                className={cn(
                  "inline-flex items-center justify-center h-4 w-4 rounded-full text-[10px] font-bold",
                  active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                )}
              >
                {s}
              </span>
            )}
            <span className="truncate">{label}</span>
          </div>
        );
      })}
    </div>
  </div>
);

const Booking = () => {
  useSEO({
    title: "Book an Eye Exam | Soteria Eye Clinic Nigeria",
    description: "Schedule your eye exam at any Soteria Eye Clinic branch. Professional optometry services across Nigeria. Book online in minutes.",
  });

  const navigate = useNavigate();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const { data: profile } = useProfile(user?.id);
  const { data: role, isLoading: roleLoading } = useUserRole();
  const { data: branches, isLoading: branchesLoading } = useBranches();
  const createAppointment = useCreateAppointment();
  const { trackSchedule } = useMetaPixel();

  const [step, setStep] = useState(1);
  const [selectedBranchId, setSelectedBranchId] = useState("");
  const [selectedService, setSelectedService] = useState<string>("");
  const [date, setDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmedAppointment, setConfirmedAppointment] = useState<Appointment | null>(null);

  const selectedBranch = branches?.find((b) => b.id === selectedBranchId);
  const selectedServiceData = SERVICES.find((s) => s.value === selectedService);

  const userCanBook = canBookAppointments(role ?? null);

  const handleNext = () => step < 4 && setStep(step + 1);
  const handleBack = () => step > 1 && setStep(step - 1);

  const handleSubmit = async () => {
    if (!date || !selectedTime || !selectedBranchId || !selectedService) return;

    const appointment = await createAppointment.mutateAsync({
      branch_id: selectedBranchId,
      service_type: selectedService,
      scheduled_date: format(date, "yyyy-MM-dd"),
      scheduled_time: selectedTime,
      duration_minutes: selectedServiceData?.duration || 30,
      notes: notes || null,
    });

    const emailAddress = profile?.email || user?.email;
    if (emailAddress && appointment.branch) {
      supabase.functions.invoke("send-appointment-confirmation", {
        body: {
          email: emailAddress,
          patientName: profile?.full_name || "Valued Patient",
          serviceType: selectedService,
          scheduledDate: format(date, "yyyy-MM-dd"),
          scheduledTime: selectedTime,
          branchName: appointment.branch.name,
          branchAddress: appointment.branch.address,
          branchCity: appointment.branch.city,
          notes: notes || undefined,
        },
      }).catch((err) => console.error("Email notification failed:", err));
    }

    trackSchedule({
      content_category: selectedService,
      content_name: selectedBranch?.name,
    });

    setConfirmedAppointment(appointment);
    setStep(5);
  };

  const handleAddToCalendar = () => {
    if (!confirmedAppointment) return;
    const [h, m] = confirmedAppointment.scheduled_time.split(":").map(Number);
    const start = new Date(confirmedAppointment.scheduled_date);
    start.setHours(h, m, 0, 0);
    downloadIcs(`soteria-appointment-${confirmedAppointment.scheduled_date}`, {
      title: `Soteria Eye Clinic – ${selectedServiceData?.label || "Eye Appointment"}`,
      description: notes || "Booked via soteriaeyeclinic.com",
      location: confirmedAppointment.branch
        ? `${confirmedAppointment.branch.name}, ${confirmedAppointment.branch.address}, ${confirmedAppointment.branch.city}`
        : undefined,
      start,
      durationMinutes: confirmedAppointment.duration_minutes || 30,
    });
  };

  // ---------- Loading ----------
  if (authLoading || roleLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 pb-16 px-4 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  // ---------- Not authenticated ----------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg mx-auto">
            <div className="rounded-2xl overflow-hidden gradient-hero text-primary-foreground p-8 sm:p-10 text-center shadow-xl">
              <Badge variant="secondary" className="bg-primary-foreground/15 text-primary-foreground border-0 mb-4">
                First time at Soteria?
              </Badge>
              <div className="inline-flex p-4 rounded-full bg-primary-foreground/15 mb-4">
                <CalendarPlus className="h-10 w-10" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold mb-3">
                Book Your First Eye Exam
              </h1>
              <p className="text-primary-foreground/80 mb-7">
                Create an account in seconds to book and manage your appointments. Already a patient? Sign in below.
              </p>

              <div className="flex flex-col gap-3">
                <Button size="lg" variant="secondary" className="font-semibold" asChild>
                  <Link to="/signup?redirect=/booking">
                    <UserPlus className="h-5 w-5 mr-2" />
                    Create an Account
                  </Link>
                </Button>

                <div className="flex items-center gap-3 my-1 text-xs uppercase tracking-wider text-primary-foreground/60">
                  <span className="h-px flex-1 bg-primary-foreground/20" />
                  Already have an account?
                  <span className="h-px flex-1 bg-primary-foreground/20" />
                </div>

                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  asChild
                >
                  <Link to="/login?redirect=/booking">
                    <LogIn className="h-5 w-5 mr-2" />
                    Sign In
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-primary-foreground/15 text-[11px] sm:text-xs text-primary-foreground/80">
                <div className="flex flex-col items-center gap-1.5">
                  <ShieldCheck className="h-5 w-5" />
                  <span>Secure account</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <CalendarPlus className="h-5 w-5" />
                  <span>Save your bookings</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <Clock className="h-5 w-5" />
                  <span>Under 30 seconds</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // ---------- Verification required ----------
  if (!userCanBook) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto">
            <div className="rounded-2xl bg-card border border-border p-8 text-center shadow-lg">
              <div className="inline-flex p-4 rounded-full bg-amber-100 dark:bg-amber-900/30 mb-4">
                <Clock className="h-10 w-10 text-amber-600 dark:text-amber-400" />
              </div>
              <h1 className="text-2xl font-display font-bold mb-2">Account Verification Required</h1>
              <p className="text-muted-foreground mb-6">
                Your account is pending verification. Once verified, you'll be able to book at any of our locations.
              </p>
              <div className="space-y-2">
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/branches">View Our Locations</Link>
                </Button>
                <Button variant="ghost" className="w-full" asChild>
                  <Link to="/dashboard">View Dashboard</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // ---------- Main flow ----------
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-32 lg:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8">
            {/* LEFT: brand hero */}
            <BookingHero />

            {/* RIGHT: stepper card */}
            <div>
              <Card className="shadow-lg border-border">
                <CardContent className="p-6 sm:p-8 space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                      Step {Math.min(step, 4)} of 4
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                      {step === 1 && "Choose your branch"}
                      {step === 2 && "Pick a service"}
                      {step === 3 && "Select date & time"}
                      {step === 4 && "Review & confirm"}
                      {step === 5 && "You're all set"}
                    </h1>
                  </div>

                  {step < 5 && <ProgressBar step={step} />}

                  {/* Step 1 */}
                  {step === 1 && (
                    <div className="space-y-4">
                      {branchesLoading ? (
                        <div className="grid sm:grid-cols-2 gap-3">
                          {[1, 2, 3, 4].map((i) => (
                            <Skeleton key={i} className="h-28 w-full" />
                          ))}
                        </div>
                      ) : (
                        <div className="grid sm:grid-cols-2 gap-3">
                          {branches?.map((branch) => {
                            const active = selectedBranchId === branch.id;
                            return (
                              <button
                                type="button"
                                key={branch.id}
                                onClick={() => setSelectedBranchId(branch.id)}
                                className={cn(
                                  "relative text-left rounded-xl border p-4 transition-all hover:shadow-md hover:border-primary/50",
                                  active
                                    ? "border-primary ring-2 ring-primary/20 bg-primary/5"
                                    : "border-border bg-card",
                                )}
                              >
                                {active && (
                                  <span className="absolute top-3 right-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                    <CheckCircle className="h-4 w-4" />
                                  </span>
                                )}
                                <div className="flex items-start gap-3">
                                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                    <MapPin className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <p className="font-semibold truncate">{branch.name}</p>
                                      {branch.is_head_office && (
                                        <Badge variant="secondary" className="bg-accent/15 text-accent-foreground text-[10px]">
                                          Head Office
                                        </Badge>
                                      )}
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{branch.address}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                      {branch.city}, {branch.state}
                                    </p>
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step 2 */}
                  {step === 2 && (
                    <div className="grid sm:grid-cols-2 gap-3">
                      {SERVICES.map((service) => {
                        const Icon = service.icon;
                        const active = selectedService === service.value;
                        return (
                          <button
                            type="button"
                            key={service.value}
                            onClick={() => setSelectedService(service.value)}
                            className={cn(
                              "relative text-left rounded-xl border p-4 transition-all hover:shadow-md hover:border-primary/50",
                              active
                                ? "border-primary ring-2 ring-primary/20 bg-primary/5"
                                : "border-border bg-card",
                            )}
                          >
                            {active && (
                              <span className="absolute top-3 right-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                <CheckCircle className="h-4 w-4" />
                              </span>
                            )}
                            <div className="flex items-start gap-3">
                              <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                                <Icon className="h-5 w-5" />
                              </div>
                              <div className="min-w-0">
                                <p className="font-semibold pr-6">{service.label}</p>
                                <p className="text-xs text-muted-foreground mt-1">{service.blurb}</p>
                                <Badge variant="outline" className="mt-2 text-[10px]">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {service.duration} min
                                </Badge>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Step 3 */}
                  {step === 3 && (
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label className="mb-2 block text-sm font-semibold">Pick a date</Label>
                        <div className="rounded-xl border border-border bg-card p-2">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="pointer-events-auto mx-auto"
                            disabled={(d) => {
                              const today = new Date();
                              today.setHours(0, 0, 0, 0);
                              return d < today || d.getDay() === 0;
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="mb-2 block text-sm font-semibold">Available times</Label>
                        {!date ? (
                          <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                            <CalendarDays className="h-8 w-8 mx-auto mb-2 opacity-50" />
                            Select a date to see available time slots.
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                                Morning
                              </p>
                              <div className="grid grid-cols-3 gap-2">
                                {morningSlots.map((time) => (
                                  <Button
                                    key={time}
                                    variant={selectedTime === time ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedTime(time)}
                                  >
                                    {formatTimeSlot(time)}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                                Afternoon
                              </p>
                              <div className="grid grid-cols-3 gap-2">
                                {afternoonSlots.map((time) => (
                                  <Button
                                    key={time}
                                    variant={selectedTime === time ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedTime(time)}
                                  >
                                    {formatTimeSlot(time)}
                                  </Button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 4 */}
                  {step === 4 && (
                    <div className="space-y-4">
                      <div className="rounded-xl border border-border bg-card overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
                          <CalendarDays className="h-4 w-4 text-primary" />
                          <h3 className="font-semibold text-sm">Appointment Details</h3>
                        </div>
                        <dl className="p-4 space-y-2 text-sm">
                          {[
                            ["Branch", selectedBranch?.name],
                            ["Service", selectedServiceData?.label],
                            ["Date", date && format(date, "EEEE, MMMM d, yyyy")],
                            ["Time", selectedTime && formatTimeSlot(selectedTime)],
                            ["Duration", `${selectedServiceData?.duration} minutes`],
                          ].map(([k, v]) => (
                            <div key={k} className="flex justify-between gap-4">
                              <dt className="text-muted-foreground">{k}</dt>
                              <dd className="font-medium text-right">{v}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="rounded-xl border border-border bg-card overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
                          <User className="h-4 w-4 text-primary" />
                          <h3 className="font-semibold text-sm">Patient Information</h3>
                        </div>
                        <dl className="p-4 space-y-2 text-sm">
                          <div className="flex justify-between gap-4">
                            <dt className="text-muted-foreground">Name</dt>
                            <dd className="font-medium">{profile?.full_name || "Not provided"}</dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-muted-foreground">Email</dt>
                            <dd className="font-medium truncate">{profile?.email || user?.email}</dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-muted-foreground">Phone</dt>
                            <dd className="font-medium">{profile?.phone_number || "Not provided"}</dd>
                          </div>
                        </dl>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="notes" className="text-sm font-semibold">
                            Additional Notes <span className="text-muted-foreground font-normal">(Optional)</span>
                          </Label>
                          <span className="text-xs text-muted-foreground">{notes.length}/500</span>
                        </div>
                        <Textarea
                          id="notes"
                          placeholder="Any specific concerns, allergies, or requests?"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value.slice(0, 500))}
                          className="resize-none"
                          rows={3}
                        />
                      </div>

                      <div className="flex items-start gap-2 text-xs text-muted-foreground p-3 rounded-lg bg-muted/40">
                        <ShieldCheck className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        Your information is private and used only to manage your appointment.
                      </div>
                    </div>
                  )}

                  {/* Step 5 */}
                  {step === 5 && confirmedAppointment && (
                    <div className="text-center space-y-6 py-4">
                      <div className="relative inline-flex items-center justify-center">
                        <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                        <div className="relative inline-flex p-5 rounded-full bg-primary/10">
                          <CheckCircle className="h-14 w-14 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-display font-bold mb-2">Appointment Confirmed!</h3>
                        <p className="text-muted-foreground text-sm">
                          A confirmation email is on its way to{" "}
                          <span className="font-medium text-foreground">{profile?.email || user?.email}</span>.
                        </p>
                      </div>

                      <div className="rounded-xl border border-border bg-muted/40 p-5 text-left max-w-md mx-auto space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Branch</span>
                          <span className="font-medium text-right">{confirmedAppointment.branch?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date</span>
                          <span className="font-medium">
                            {format(new Date(confirmedAppointment.scheduled_date), "EEEE, MMMM d, yyyy")}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Time</span>
                          <span className="font-medium">{formatTimeSlot(confirmedAppointment.scheduled_time)}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                        <Button variant="outline" className="flex-1" onClick={handleAddToCalendar}>
                          <CalendarPlus className="mr-2 h-4 w-4" />
                          Add to Calendar
                        </Button>
                        <Button className="flex-1" asChild>
                          <Link to="/dashboard?tab=appointments">View Appointments</Link>
                        </Button>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link to="/">Back to Home</Link>
                      </Button>
                    </div>
                  )}

                  {/* Desktop nav buttons */}
                  {step < 5 && (
                    <div className="hidden md:flex justify-between pt-2 border-t border-border">
                      <Button
                        variant="outline"
                        onClick={step === 1 ? () => navigate(-1) : handleBack}
                      >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        {step === 1 ? "Cancel" : "Back"}
                      </Button>
                      {step < 4 ? (
                        <Button
                          onClick={handleNext}
                          disabled={
                            (step === 1 && !selectedBranchId) ||
                            (step === 2 && !selectedService) ||
                            (step === 3 && (!date || !selectedTime))
                          }
                        >
                          Continue
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        <Button onClick={handleSubmit} disabled={createAppointment.isPending}>
                          {createAppointment.isPending ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Booking...
                            </>
                          ) : (
                            "Confirm Booking"
                          )}
                        </Button>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky action bar */}
      {step < 5 && (
        <div className="md:hidden fixed bottom-16 left-0 right-0 z-40 bg-background/95 backdrop-blur border-t border-border p-3 safe-area-bottom">
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={step === 1 ? () => navigate(-1) : handleBack}
            >
              <ArrowLeft className="mr-1 h-4 w-4" />
              {step === 1 ? "Cancel" : "Back"}
            </Button>
            {step < 4 ? (
              <Button
                className="flex-[2]"
                onClick={handleNext}
                disabled={
                  (step === 1 && !selectedBranchId) ||
                  (step === 2 && !selectedService) ||
                  (step === 3 && (!date || !selectedTime))
                }
              >
                Continue
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            ) : (
              <Button className="flex-[2]" onClick={handleSubmit} disabled={createAppointment.isPending}>
                {createAppointment.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Booking...
                  </>
                ) : (
                  "Confirm Booking"
                )}
              </Button>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Booking;
