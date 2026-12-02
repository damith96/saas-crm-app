"use client";

import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { ICompanyFormValues } from "@/interfaces/company";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Building2,
  CircleHelp,
  ImagePlus,
  MapPin,
  Phone,
  Upload,
  X,
} from "lucide-react";

const companySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Company name is required.")
    .max(150, "Company name cannot exceed 150 characters."),

  description: z.string().max(1000).default(""),

  companyCode: z.string().trim().min(1, "Company code is required.").max(50),

  emailAddress: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Enter a valid email address."),

  businessPhoneNumber: z
    .string()
    .trim()
    .min(1, "Business phone number is required.")
    .max(30),

  landPhoneNumber: z.string().max(30).default(""),
  addressLine1: z.string().max(200).default(""),
  addressLine2: z.string().max(200).default(""),
  city: z.string().max(100).default(""),
  province: z.string().max(100).default(""),
  postalCode: z.string().max(20).default(""),
  country: z.string().max(100).default(""),

  allowTransferStock: z.boolean().default(false),

  logo: z.custom<File | null>().nullable().default(null),
  removeLogo: z.boolean().default(false),
});

interface CompanyFormProps {
  defaultValues: ICompanyFormValues;
  submitLabel: string;
  isSubmitting?: boolean;
  existingLogoUrl?: string | null;
  onSubmit: (values: ICompanyFormValues) => Promise<void>;
  onCancel: () => void;
}

export function CompanyForm({
  defaultValues,
  submitLabel,
  isSubmitting = false,
  existingLogoUrl,
  onSubmit,
  onCancel,
}: CompanyFormProps) {
  const [logoPreview, setLogoPreview] = useState<string | null>(
    existingLogoUrl ?? null,
  );

  const form = useForm<ICompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues,
  });

  const selectedLogo = form.watch("logo");

  useEffect(() => {
    if (!selectedLogo) {
      setLogoPreview(existingLogoUrl ?? null);
      return;
    }

    const previewUrl = URL.createObjectURL(selectedLogo);
    setLogoPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [selectedLogo, existingLogoUrl]);

  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;

    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      form.setError("logo", {
        message: "Only PNG, JPG and WEBP images are allowed.",
      });
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      form.setError("logo", {
        message: "Logo must be smaller than 2 MB.",
      });
      event.target.value = "";
      return;
    }

    form.clearErrors("logo");
    form.setValue("logo", file, { shouldValidate: true });
    form.setValue("logo", file, {
      shouldValidate: true,
    });

    form.setValue("removeLogo", false, {
      shouldValidate: true,
    });
  };

  const handleRemoveLogo = () => {
    form.setValue("logo", null, { shouldValidate: true });
    form.setValue("removeLogo", true, { shouldValidate: true });
    setLogoPreview(null);
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]"
    >
      <div className="space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Building2 className="h-5 w-5 text-muted-foreground" />
              Basic Information
            </CardTitle>
          </CardHeader>

          <CardContent>
            <FieldGroup>
              <Controller
                control={form.control}
                name="name"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="name">Company Name *</FieldLabel>
                    <Input
                      {...field}
                      id="name"
                      placeholder="Enter company name"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="description"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="description">Description</FieldLabel>
                    <Textarea
                      {...field}
                      id="description"
                      placeholder="Describe your company"
                      rows={3}
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Controller
                  control={form.control}
                  name="companyCode"
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="companyCode">
                        Company Code *
                      </FieldLabel>
                      <Input
                        {...field}
                        id="companyCode"
                        placeholder="e.g. W-001"
                        aria-invalid={fieldState.invalid}
                      />
                      <FieldError errors={[fieldState.error]} />
                    </Field>
                  )}
                />

                <Controller
                  control={form.control}
                  name="emailAddress"
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="emailAddress">
                        Email Address *
                      </FieldLabel>
                      <Input
                        {...field}
                        id="emailAddress"
                        type="email"
                        placeholder="company@example.com"
                        aria-invalid={fieldState.invalid}
                      />
                      <FieldError errors={[fieldState.error]} />
                    </Field>
                  )}
                />
              </div>
            </FieldGroup>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Phone className="h-5 w-5 text-muted-foreground" />
              Contact Information
            </CardTitle>
          </CardHeader>

          <CardContent>
            <FieldGroup className="grid gap-5 sm:grid-cols-2">
              <Controller
                control={form.control}
                name="businessPhoneNumber"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="businessPhoneNumber">
                      Business Phone Number *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="businessPhoneNumber"
                      placeholder="+94 77 123 4567"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="landPhoneNumber"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="landPhoneNumber">
                      Land Phone Number
                    </FieldLabel>
                    <Input
                      {...field}
                      id="landPhoneNumber"
                      placeholder="+94 11 234 5678"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </FieldGroup>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              Address Information
            </CardTitle>
          </CardHeader>

          <CardContent>
            <FieldGroup>
              <Controller
                control={form.control}
                name="addressLine1"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="addressLine1">
                      Address Line 1
                    </FieldLabel>
                    <Input
                      {...field}
                      id="addressLine1"
                      placeholder="Street address"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="addressLine2"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="addressLine2">
                      Address Line 2
                    </FieldLabel>
                    <Input
                      {...field}
                      id="addressLine2"
                      placeholder="Apartment, suite, etc."
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                {(
                  [
                    ["city", "City", "Colombo"],
                    ["province", "State / Province", "Western Province"],
                    ["postalCode", "Postal Code", "10100"],
                    ["country", "Country", "Sri Lanka"],
                  ] as const
                ).map(([name, label, placeholder]) => (
                  <Controller
                    key={name}
                    control={form.control}
                    name={name}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={name}>{label}</FieldLabel>
                        <Input
                          {...field}
                          id={name}
                          placeholder={placeholder}
                          aria-invalid={fieldState.invalid}
                        />
                        <FieldError errors={[fieldState.error]} />
                      </Field>
                    )}
                  />
                ))}
              </div>
            </FieldGroup>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Additional Information</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <Controller
              control={form.control}
              name="allowTransferStock"
              render={({ field }) => (
                <Field orientation="horizontal">
                  <Checkbox
                    id="allowTransferStock"
                    checked={field.value}
                    onCheckedChange={(checked) =>
                      field.onChange(checked === true)
                    }
                  />
                  <FieldContent>
                    <FieldLabel htmlFor="allowTransferStock">
                      Allow Transfer Stock
                    </FieldLabel>
                    <FieldDescription>
                      Enable this company to receive stock transfers from other
                      companies.
                    </FieldDescription>
                  </FieldContent>
                </Field>
              )}
            />

            <Field>
              <FieldLabel>Company Logo</FieldLabel>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex min-h-36 items-center justify-center rounded-lg border border-dashed bg-muted/20 p-4">
                  {logoPreview ? (
                    <div className="relative">
                      <img
                        src={logoPreview}
                        alt="Company logo preview"
                        className="max-h-28 max-w-full object-contain"
                      />
                      <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        className="absolute -right-3 -top-3 h-7 w-7"
                        onClick={handleRemoveLogo}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <ImagePlus className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">
                        Logo preview
                      </p>
                    </div>
                  )}
                </div>

                <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed p-4 text-center transition-colors hover:bg-muted/50">
                  <Upload className="h-7 w-7 text-muted-foreground" />
                  <span className="mt-2 text-sm font-medium">
                    Upload company logo
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground">
                    PNG, JPG or WEBP · Maximum 2 MB
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="sr-only"
                    onChange={handleLogoChange}
                  />
                </label>
              </div>

              <FieldError errors={[form.formState.errors.logo]} />
            </Field>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            Cancel
          </Button>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : submitLabel}
          </Button>
        </div>
      </div>

      {/* Help panel */}
      <Card className="xl:sticky xl:top-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CircleHelp className="h-5 w-5 text-muted-foreground" />
            Help
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-5 text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">1.</strong> Add the basic
            information and contact details of your company.
          </p>

          <p>
            <strong className="text-foreground">2.</strong> Provide the
            company's address to maintain accurate business information.
          </p>

          <p>
            <strong className="text-foreground">3.</strong> Upload your company
            logo to personalize your company profile.
          </p>

          <p>
            <strong className="text-foreground">4.</strong> Configure stock
            transfer settings if your organization uses inventory management.
          </p>
        </CardContent>
      </Card>
    </form>
  );
}
