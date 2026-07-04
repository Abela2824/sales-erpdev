import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Save, Bell, Shield, Palette, Globe, Users,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { FormPageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { companySettingsSchema, securitySchema } from "@/lib/schemas";
import type { CompanySettingsFormData, SecurityFormData } from "@/lib/schemas";

const settingsSections = [
  { id: "general", label: "General", icon: Globe },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "users", label: "Users & Permissions", icon: Users },
] as const;

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const isLoading = useLoading(500);

  const companyForm = useForm<CompanySettingsFormData>({
    resolver: zodResolver(companySettingsSchema),
    defaultValues: {
      companyName: "SUM ERP Inc.",
      taxId: "XX-XXXXXXX",
      email: "contact@sumerp.com",
      phone: "+1 (555) 000-0000",
      address: "123 Business Ave, Suite 100, San Francisco, CA 94105",
    },
  });

  const securityForm = useForm<SecurityFormData>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  if (isLoading) {
    return <FormPageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your system preferences and configuration"
        breadcrumbs={[{ label: "Settings" }]}
      />

      <div className="flex gap-6">
        {/* Settings sidebar */}
        <div className="hidden md:flex flex-col w-48 gap-1 flex-shrink-0">
          {settingsSections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveTab(section.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 text-sm rounded-lg transition-colors text-left ${
                  activeTab === section.id
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Icon className="h-4 w-4" />
                {section.label}
              </button>
            );
          })}
        </div>

        {/* Settings content */}
        <div className="flex-1 max-w-2xl">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="md:hidden">
            <TabsList className="w-full overflow-x-auto">
              {settingsSections.map((s) => (
                <TabsTrigger key={s.id} value={s.id} className="text-xs">{s.label}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {activeTab === "general" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Company Information</CardTitle>
                  <CardDescription>Update your company details and branding</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form onSubmit={companyForm.handleSubmit((data) => console.log(data))}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        label="Company Name"
                        required
                        registration={companyForm.register("companyName")}
                        error={companyForm.formState.errors.companyName}
                      />
                      <FormField
                        label="Tax ID"
                        required
                        registration={companyForm.register("taxId")}
                        error={companyForm.formState.errors.taxId}
                      />
                      <FormField
                        label="Email"
                        required
                        type="email"
                        registration={companyForm.register("email")}
                        error={companyForm.formState.errors.email}
                      />
                      <FormField
                        label="Phone"
                        required
                        type="tel"
                        registration={companyForm.register("phone")}
                        error={companyForm.formState.errors.phone}
                      />
                    </div>
                    <div className="mt-4">
                      <FormField
                        label="Address"
                        required
                        registration={companyForm.register("address")}
                        error={companyForm.formState.errors.address}
                      />
                    </div>
                    <Separator className="my-4" />
                    <div className="flex justify-end">
                      <Button type="submit" disabled={companyForm.formState.isSubmitting}>
                        <Save className="h-4 w-4" />
                        {companyForm.formState.isSubmitting ? "Saving..." : "Save Changes"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fiscal Year</CardTitle>
                  <CardDescription>Configure your accounting period</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700">Fiscal Year Start</label>
                      <Input defaultValue="January 1" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700">Currency</label>
                      <Input defaultValue="USD ($)" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "notifications" && (
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose which notifications to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: "Low Stock Alerts", description: "Notify when inventory falls below reorder point" },
                  { label: "Order Updates", description: "Changes to purchase and sales orders" },
                  { label: "Payment Confirmations", description: "When payments are received or sent" },
                  { label: "System Announcements", description: "Maintenance updates and new features" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.description}</p>
                    </div>
                    <button className="relative w-9 h-5 rounded-full bg-navy-900 transition-colors">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white shadow-sm" />
                    </button>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-end">
                  <Button>
                    <Save className="h-4 w-4" />
                    Save Preferences
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Manage password and authentication settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={securityForm.handleSubmit((data) => console.log(data))}>
                  <FormField
                    label="Current Password"
                    type="password"
                    required
                    registration={securityForm.register("currentPassword")}
                    error={securityForm.formState.errors.currentPassword}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <FormField
                      label="New Password"
                      type="password"
                      required
                      registration={securityForm.register("newPassword")}
                      error={securityForm.formState.errors.newPassword}
                      description="At least 8 characters with 1 uppercase letter and 1 number"
                    />
                    <FormField
                      label="Confirm New Password"
                      type="password"
                      required
                      registration={securityForm.register("confirmNewPassword")}
                      error={securityForm.formState.errors.confirmNewPassword}
                    />
                  </div>
                  <Separator className="my-4" />
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium text-slate-900">Two-Factor Authentication</p>
                      <p className="text-xs text-slate-500">Add an extra layer of security to your account</p>
                    </div>
                    <Button variant="outline" size="sm" type="button">Enable</Button>
                  </div>
                  <Separator className="my-4" />
                  <div className="flex justify-end">
                    <Button type="submit" disabled={securityForm.formState.isSubmitting}>
                      <Save className="h-4 w-4" />
                      {securityForm.formState.isSubmitting ? "Updating..." : "Update Password"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {activeTab === "appearance" && (
            <Card>
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>Customize the look and feel of SUM ERP</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Theme</label>
                  <div className="flex gap-3">
                    {["Light", "Dark", "System"].map((theme) => (
                      <button
                        key={theme}
                        className="flex items-center justify-center w-24 h-10 rounded-lg border border-slate-200 text-sm text-slate-700 hover:border-slate-300 transition-colors bg-white"
                      >
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>
                <Separator />
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Density</label>
                  <div className="flex gap-3">
                    {["Compact", "Comfortable", "Spacious"].map((density) => (
                      <button
                        key={density}
                        className="flex items-center justify-center w-28 h-10 rounded-lg border border-navy-900 text-sm text-navy-900 font-medium transition-colors bg-navy-50"
                      >
                        {density}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "users" && (
            <Card>
              <CardHeader>
                <CardTitle>Users & Permissions</CardTitle>
                <CardDescription>Manage user accounts and access levels</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-500">User management is available in the full settings panel.</p>
                <Button variant="outline" className="mt-4">Manage Users</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
