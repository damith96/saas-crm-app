"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Clock,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  Sparkles,
  User,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";

import { useAuth } from "@/contexts/auth.context";
import authService from "@/services/auth.service";

enum PlanCode {
  FreeTrial = "FreeTrial",
  Paid = "Paid",
}
// --------------------------------------------------
// Validation schema
// --------------------------------------------------

const registerSchema = z
  .object({
    organizationName: z
      .string()
      .trim()
      .min(2, "Organization name must be at least 2 characters")
      .max(150, "Organization name cannot exceed 150 characters"),

    firstName: z.string().min(1, "First name is required"),

    lastName: z.string().min(1, "Last name is required"),

    email: z
      .string()
      .min(1, "Email is required")
      .email("Enter a valid email address"),

    businessPhoneNumber: z
      .string()
      .min(10, "Enter a valid phone number")
      .max(15, "Phone number cannot exceed 15 characters"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-zA-Z]/, "Password must contain at least one letter")
      .regex(/[0-9]/, "Password must contain at least one number"),

    confirmPassword: z.string().min(1, "Please confirm your password"),

    terms: z.literal(true, {
      error: "You must accept the terms to continue",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

// --------------------------------------------------
// Registration page
// --------------------------------------------------

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { login } = useAuth();

  const selectedPlan = searchParams.get("plan");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isFreeTrial = selectedPlan === "free-trial";

  // Redirect users who haven't selected a valid plan.
  useEffect(() => {
    if (!isFreeTrial) {
      router.replace("/auth/plans");
    }
  }, [isFreeTrial, router]);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),

    defaultValues: {
      organizationName: "",
      firstName: "",
      lastName: "",
      email: "",
      businessPhoneNumber: "",
      password: "",
      confirmPassword: "",
      terms: undefined,
    },
  });

  // --------------------------------------------------
  // Submit registration
  // --------------------------------------------------

  async function onSubmit(values: RegisterFormValues) {
    if (!isFreeTrial) {
      toast.error("Please select a subscription plan first.");
      router.replace("/auth/plans");
      return;
    }

    try {
      const data = await authService.register({
        organizationName: values.organizationName,
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        businessPhoneNumber: values.businessPhoneNumber,
        password: values.password,
        planCode: PlanCode.FreeTrial,
      });

      login(data.data.accessToken);

      toast.success("Your workspace has been created!");

      router.push("/dashboard");
    } catch {
      toast.error("Registration failed. Please try again.");
    }
  }

  // Avoid displaying the registration form while redirecting.
  if (!isFreeTrial) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-10 sm:px-8">
      <div className="w-full max-w-xl">
        {/* Back to plans */}
        <Link
          href="/auth/plans"
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-violet-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to plans
        </Link>

        {/* Main card */}
        <div className="overflow-hidden">
          {/* Header */}
          <div className="border-b border-slate-100 px-6 sm:px-9">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
              <Sparkles className="h-3.5 w-3.5" />
              Start your free trial
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
              Create your workspace
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Set up your organization and start managing your customer
              relationships with Vertex CRM.
            </p>
          </div>

          {/* Trial information */}
          <div className="px-6 pt-6 sm:px-9">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-violet-200 bg-gradient-to-r from-violet-50 to-indigo-50 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-violet-600 shadow-sm">
                  <Clock className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Free Trial Plan
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Full CRM access for 30 days. No credit card required.
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-2xl font-bold text-violet-700">$0</p>
                <p className="text-xs text-slate-500">30 days</p>
              </div>
            </div>
          </div>

          {/* Registration form */}
          <div className="px-6 py-7 sm:px-9">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FieldGroup>
                {/* Organization name */}
                <div className="space-y-3">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Organization information
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Tell us about the organization using Vertex CRM.
                    </p>
                  </div>

                  <Controller
                    name="organizationName"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <FieldLabel>Organization name</FieldLabel>

                        <div className="relative">
                          <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                          <Input
                            {...field}
                            type="text"
                            placeholder="Your company name"
                            className="h-11 pl-10"
                            autoComplete="organization"
                          />
                        </div>

                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>

                {/* Personal information */}
                <div className="space-y-3 pt-2">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Administrator information
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Create the account for your workspace administrator.
                    </p>
                  </div>

                  {/* First name and Last name */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Controller
                      name="firstName"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field>
                          <FieldLabel>First name</FieldLabel>

                          <div className="relative">
                            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                            <Input
                              {...field}
                              type="text"
                              placeholder="John"
                              className="h-11 pl-10"
                              autoComplete="given-name"
                            />
                          </div>

                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />

                    <Controller
                      name="lastName"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field>
                          <FieldLabel>Last name</FieldLabel>

                          <Input
                            {...field}
                            type="text"
                            placeholder="Doe"
                            className="h-11"
                            autoComplete="family-name"
                          />

                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />
                  </div>

                  {/* Email */}
                  <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <FieldLabel>Work email</FieldLabel>

                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                          <Input
                            {...field}
                            type="email"
                            placeholder="you@company.com"
                            className="h-11 pl-10"
                            autoComplete="email"
                          />
                        </div>

                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>

                {/* Business phone number */}
                <Controller
                  name="businessPhoneNumber"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field>
                      <FieldLabel>Business phone number</FieldLabel>

                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                        <Input
                          {...field}
                          type="tel"
                          placeholder="123-456-7890"
                          className="h-11 pl-10"
                          autoComplete="tel"
                        />
                      </div>

                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Password information */}
                <div className="space-y-3 pt-2">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Account security
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Choose a secure password for your account.
                    </p>
                  </div>

                  {/* Password */}
                  <Controller
                    name="password"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <FieldLabel>Password</FieldLabel>

                        <div className="relative">
                          <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                          <Input
                            {...field}
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a password"
                            className="h-11 px-10"
                            autoComplete="new-password"
                          />

                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>

                        {fieldState.invalid ? (
                          <FieldError errors={[fieldState.error]} />
                        ) : (
                          <p className="text-xs text-muted-foreground">
                            Use at least 8 characters with a mix of letters and
                            numbers.
                          </p>
                        )}
                      </Field>
                    )}
                  />

                  {/* Confirm password */}
                  <Controller
                    name="confirmPassword"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field>
                        <FieldLabel>Confirm password</FieldLabel>

                        <div className="relative">
                          <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                          <Input
                            {...field}
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm your password"
                            className="h-11 px-10"
                            autoComplete="new-password"
                          />

                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword((v) => !v)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
                            aria-label={
                              showConfirmPassword
                                ? "Hide password"
                                : "Show password"
                            }
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>

                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>

                {/* Terms */}
                <Controller
                  name="terms"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field orientation="horizontal">
                      <Checkbox
                        checked={field.value === true}
                        onCheckedChange={field.onChange}
                      />

                      <div className="space-y-1">
                        <FieldLabel className="font-normal text-muted-foreground">
                          I agree to the{" "}
                          <Link
                            href="/terms"
                            className="font-medium text-violet-600 hover:text-violet-500"
                          >
                            Terms of Service
                          </Link>{" "}
                          and{" "}
                          <Link
                            href="/privacy"
                            className="font-medium text-violet-600 hover:text-violet-500"
                          >
                            Privacy Policy
                          </Link>
                          .
                        </FieldLabel>

                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </div>
                    </Field>
                  )}
                />
              </FieldGroup>

              {/* Submit button */}
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="h-12 w-full bg-slate-950 text-white shadow-lg shadow-slate-900/10 transition-all hover:bg-slate-800"
              >
                {form.formState.isSubmitting
                  ? "Creating your workspace..."
                  : "Create workspace"}

                {!form.formState.isSubmitting && (
                  <ArrowRight className="ml-2 h-4 w-4" />
                )}
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                No credit card required to start your trial.
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-medium text-violet-600 hover:text-violet-500"
          >
            Sign in
          </Link>
        </p>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Vertex CRM. All rights reserved.
        </p>
      </div>
    </div>
  );
}

// --------------------------------------------------
// Suspense wrapper for useSearchParams
// --------------------------------------------------

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}

// "use client";

// import { useState } from "react";
// import { useForm, Controller } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, User } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import { Input } from "@/components/ui/input";
// import {
//   Field,
//   FieldError,
//   FieldGroup,
//   FieldLabel,
// } from "@/components/ui/field";
// import { useAuth } from "@/contexts/auth.context";
// import authService from "@/services/auth.service";
// import { toast } from "sonner";

// const registerSchema = z
//   .object({
//     firstName: z.string().min(1, "First name is required"),
//     lastName: z.string().min(1, "Last name is required"),
//     email: z
//       .string()
//       .min(1, "Email is required")
//       .email("Enter a valid email address"),
//     password: z
//       .string()
//       .min(8, "Password must be at least 8 characters")
//       .regex(/[a-zA-Z]/, "Password must contain at least one letter")
//       .regex(/[0-9]/, "Password must contain at least one number"),
//     confirmPassword: z.string().min(1, "Please confirm your password"),
//     terms: z.literal(true, {
//       error: "You must accept the terms to continue",
//     }),
//   })
//   .refine((data) => data.password === data.confirmPassword, {
//     message: "Passwords do not match",
//     path: ["confirmPassword"],
//   });

// type RegisterFormValues = z.infer<typeof registerSchema>;

// export default function RegisterPage() {
//   const router = useRouter();
//   const { login } = useAuth();
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const form = useForm<RegisterFormValues>({
//     resolver: zodResolver(registerSchema),
//     defaultValues: {
//       firstName: "",
//       lastName: "",
//       email: "",
//       password: "",
//       confirmPassword: "",
//       terms: undefined,
//     },
//   });

//   async function onSubmit({
//     firstName,
//     lastName,
//     email,
//     password,
//   }: RegisterFormValues) {
//     try {
//       const data = await authService.register({ firstName, lastName, email, password });
//       login(data.data.accessToken);
//       toast.success("Account created! Welcome to Vertex CRM.");
//       router.push("/dashboard");
//     } catch {
//       toast.error("Registration failed. Please try again.");
//     }
//   }

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-white px-6 py-12 lg:px-16">
//       <div className="w-full max-w-md">
//         <div>
//           <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
//             Create your account
//           </h1>

//           <p className="mt-2 text-sm leading-6 text-muted-foreground">
//             Get started with Vertex CRM and manage your customer relationships
//             in one place.
//           </p>
//         </div>

//         <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-5">
//           <FieldGroup>
//             {/* First name & Last name */}
//             <div className="grid gap-5 sm:grid-cols-2">
//               <Controller
//                 name="firstName"
//                 control={form.control}
//                 render={({ field, fieldState }) => (
//                   <Field>
//                     <FieldLabel>First name</FieldLabel>

//                     <div className="relative">
//                       <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

//                       <Input
//                         {...field}
//                         type="text"
//                         placeholder="John"
//                         className="h-11 pl-10"
//                         autoComplete="given-name"
//                       />
//                     </div>

//                     {fieldState.invalid && (
//                       <FieldError errors={[fieldState.error]} />
//                     )}
//                   </Field>
//                 )}
//               />

//               <Controller
//                 name="lastName"
//                 control={form.control}
//                 render={({ field, fieldState }) => (
//                   <Field>
//                     <FieldLabel>Last name</FieldLabel>

//                     <Input
//                       {...field}
//                       type="text"
//                       placeholder="Doe"
//                       className="h-11"
//                       autoComplete="family-name"
//                     />

//                     {fieldState.invalid && (
//                       <FieldError errors={[fieldState.error]} />
//                     )}
//                   </Field>
//                 )}
//               />
//             </div>

//             {/* Email */}
//             <Controller
//               name="email"
//               control={form.control}
//               render={({ field, fieldState }) => (
//                 <Field>
//                   <FieldLabel>Work email</FieldLabel>

//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

//                     <Input
//                       {...field}
//                       type="email"
//                       placeholder="you@company.com"
//                       className="h-11 pl-10"
//                       autoComplete="email"
//                     />
//                   </div>

//                   {fieldState.invalid && (
//                     <FieldError errors={[fieldState.error]} />
//                   )}
//                 </Field>
//               )}
//             />

//             {/* Password */}
//             <Controller
//               name="password"
//               control={form.control}
//               render={({ field, fieldState }) => (
//                 <Field>
//                   <FieldLabel>Password</FieldLabel>

//                   <div className="relative">
//                     <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

//                     <Input
//                       {...field}
//                       type={showPassword ? "text" : "password"}
//                       placeholder="Create a password"
//                       className="h-11 px-10"
//                       autoComplete="new-password"
//                     />

//                     <button
//                       type="button"
//                       onClick={() => setShowPassword((v) => !v)}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
//                       aria-label={showPassword ? "Hide password" : "Show password"}
//                     >
//                       {showPassword ? (
//                         <EyeOff className="h-4 w-4" />
//                       ) : (
//                         <Eye className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>

//                   {fieldState.invalid ? (
//                     <FieldError errors={[fieldState.error]} />
//                   ) : (
//                     <p className="text-xs text-muted-foreground">
//                       Use at least 8 characters with a mix of letters and numbers.
//                     </p>
//                   )}
//                 </Field>
//               )}
//             />

//             {/* Confirm password */}
//             <Controller
//               name="confirmPassword"
//               control={form.control}
//               render={({ field, fieldState }) => (
//                 <Field>
//                   <FieldLabel>Confirm password</FieldLabel>

//                   <div className="relative">
//                     <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

//                     <Input
//                       {...field}
//                       type={showConfirmPassword ? "text" : "password"}
//                       placeholder="Confirm your password"
//                       className="h-11 px-10"
//                       autoComplete="new-password"
//                     />

//                     <button
//                       type="button"
//                       onClick={() => setShowConfirmPassword((v) => !v)}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
//                       aria-label={
//                         showConfirmPassword ? "Hide password" : "Show password"
//                       }
//                     >
//                       {showConfirmPassword ? (
//                         <EyeOff className="h-4 w-4" />
//                       ) : (
//                         <Eye className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>

//                   {fieldState.invalid && (
//                     <FieldError errors={[fieldState.error]} />
//                   )}
//                 </Field>
//               )}
//             />

//             {/* Terms */}
//             <Controller
//               name="terms"
//               control={form.control}
//               render={({ field, fieldState }) => (
//                 <Field orientation="horizontal">
//                   <Checkbox
//                     checked={field.value === true}
//                     onCheckedChange={field.onChange}
//                   />

//                   <div className="space-y-1">
//                     <FieldLabel className="font-normal text-muted-foreground">
//                       I agree to the{" "}
//                       <Link
//                         href="/terms"
//                         className="font-medium text-indigo-600 hover:text-indigo-500"
//                       >
//                         Terms of Service
//                       </Link>{" "}
//                       and{" "}
//                       <Link
//                         href="/privacy"
//                         className="font-medium text-indigo-600 hover:text-indigo-500"
//                       >
//                         Privacy Policy
//                       </Link>
//                       .
//                     </FieldLabel>

//                     {fieldState.invalid && (
//                       <FieldError errors={[fieldState.error]} />
//                     )}
//                   </div>
//                 </Field>
//               )}
//             />
//           </FieldGroup>

//           <Button
//             type="submit"
//             disabled={form.formState.isSubmitting}
//             className="h-11 w-full bg-slate-950 text-white hover:bg-slate-800"
//           >
//             {form.formState.isSubmitting ? "Creating account…" : "Create account"}
//             <ArrowRight className="ml-2 h-4 w-4" />
//           </Button>
//         </form>

//         <p className="mt-8 text-center text-sm text-muted-foreground">
//           Already have an account?{" "}
//           <Link
//             href="/auth/login"
//             className="font-medium text-indigo-600 hover:text-indigo-500"
//           >
//             Sign in
//           </Link>
//         </p>

//         <p className="mt-10 text-center text-xs text-muted-foreground">
//           © {new Date().getFullYear()} Vertex CRM. All rights reserved.
//         </p>
//       </div>
//     </div>
//   );
// }
