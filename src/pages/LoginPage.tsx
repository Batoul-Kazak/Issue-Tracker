import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/auth-context";
import { useForm } from "react-hook-form";
import {
  LoginSchema,
  type LoginFormData,
} from "@/features/auth/schemas/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(data: LoginFormData) {
    console.log("Zod Errors:", form.formState.errors);

    try {
      await login(data.email, data.password);
      toast.success("Welcome back!");
      navigate("/projects");
    } catch {
      toast.error("Invalid email or password");
    }
  }

  return (
    <div className="bg-gradient-to-tl from-white/80 to-white dark:from-surface-dark/80 dark:to-surface-dark backdrop-blur-md p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 w-full max-w-md">
      <h1 className="text-heading font-bold mb-6 text-center text-brand-900 dark:text-brand-100">
        Welcome Back
      </h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Logging in..." : "Log In"}
          </Button>

          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-brand-500 hover:text-brand-700 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
}
