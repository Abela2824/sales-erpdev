import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Camera, Save } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { FormPageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { profileSchema } from "@/lib/schemas";
import type { ProfileFormData } from "@/lib/schemas";

export function ProfilePage() {
  const isLoading = useLoading(500);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "Sarah",
      lastName: "Chen",
      email: "sarah.chen@sumerp.com",
      phone: "+1 (555) 123-4567",
      bio: "Senior software engineer with 8+ years of experience in full-stack development.",
      officeLocation: "San Francisco, CA",
      extension: "x1234",
    },
  });

  if (isLoading) {
    return <FormPageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Profile"
        description="Manage your personal information and preferences"
        breadcrumbs={[{ label: "Profile" }]}
      />

      <div className="max-w-2xl space-y-6">
        {/* Profile picture */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="text-lg bg-navy-900 text-white">SC</AvatarFallback>
                </Avatar>
                <button className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Sarah Chen</h2>
                <p className="text-sm text-slate-500">Senior Engineer</p>
                <p className="text-sm text-slate-500">Engineering Department</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit((data) => console.log(data))}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="First Name"
                  required
                  registration={register("firstName")}
                  error={errors.firstName}
                />
                <FormField
                  label="Last Name"
                  required
                  registration={register("lastName")}
                  error={errors.lastName}
                />
                <FormField
                  label="Email"
                  required
                  type="email"
                  registration={register("email")}
                  error={errors.email}
                />
                <FormField
                  label="Phone"
                  required
                  type="tel"
                  registration={register("phone")}
                  error={errors.phone}
                />
              </div>
              <div className="mt-4">
                <FormField
                  label="Bio"
                  registration={register("bio")}
                  error={errors.bio}
                  textarea
                />
              </div>
              <Separator className="my-4" />
              <div className="flex justify-end">
                <Button type="submit" disabled={isSubmitting}>
                  <Save className="h-4 w-4" />
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>Your work contact details</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Office Location"
                  registration={register("officeLocation")}
                  error={errors.officeLocation}
                />
                <FormField
                  label="Extension"
                  registration={register("extension")}
                  error={errors.extension}
                />
              </div>
              <Separator className="my-4" />
              <div className="flex justify-end">
                <Button type="submit" disabled={isSubmitting}>
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
