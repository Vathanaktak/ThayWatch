import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormValues } from "../schema";

export type DemoAccount = {
  name: string;
  email: string;
  password: string;
  avatar: string;
};

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    name: "Alex Morgan",
    email: "alex@ThayWatch.com",
    password: "alex1234",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Mia Chen",
    email: "mia@ThayWatch.com",
    password: "mia2024",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Ryan Brooks",
    email: "ryan@ThayWatch.com",
    password: "ryan2024",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
  },
];

export function getStoredUser() {
  if (typeof window === "undefined") return null;

  try {
    const stored = localStorage.getItem("ThayWatch_session");
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function saveStoredUser(user: DemoAccount) {
  if (typeof window === "undefined") return;
  localStorage.setItem("ThayWatch_session", JSON.stringify(user));
  window.dispatchEvent(new Event("ThayWatch-session-changed"));
}

export function clearStoredUser() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("ThayWatch_session");
  window.dispatchEvent(new Event("ThayWatch-session-changed"));
}

export function useLogin() {
  const router = useRouter();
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
      await new Promise((resolve) => setTimeout(resolve, 700));

      const normalizedEmail = data.email.trim().toLowerCase();
      const matchedUser = DEMO_ACCOUNTS.find(
        (account) =>
          account.email.toLowerCase() === normalizedEmail &&
          account.password === data.password,
      );

      if (!matchedUser) {
        setServerError(
          "Invalid email or password. Try one of the demo accounts.",
        );
        return;
      }

      saveStoredUser(matchedUser);
      const redirectTarget =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("redirect") ||
            "/home"
          : "/home";
      router.push(redirectTarget);
    } catch {
      setServerError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillDemoAccount = (account: DemoAccount) => {
    form.setValue("email", account.email, { shouldValidate: true });
    form.setValue("password", account.password, { shouldValidate: true });
    form.setValue("rememberMe", true, { shouldValidate: true });
  };

  const loginAsDemoUser = () => {
    fillDemoAccount(DEMO_ACCOUNTS[0]);
    form.handleSubmit(onSubmit)();
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isSubmitting,
    serverError,
    loginAsDemoUser,
    fillDemoAccount,
    demoAccounts: DEMO_ACCOUNTS,
  };
}
