import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormValues } from "../schema";

export function useLogin() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    mode: "onTouched",
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    setServerError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Logged in with:", data);
    } catch {
      setServerError("Invalid credentials. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const loginAsDemoUser = () => {
    form.setValue("email", "me@gmail.com", { shouldValidate: true });
    form.setValue("password", "11112222", { shouldValidate: true });
    form.setValue("rememberMe", true, { shouldValidate: true });
    form.handleSubmit(onSubmit)();
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isSubmitting,
    serverError,
    loginAsDemoUser,
  };
}