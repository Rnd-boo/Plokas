"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { LoginForm, loginSchemaForm, RegisterForm, registerSchemaForm } from "@/validation/auth.validation";
import {
  INITIAL_LOGIN_FORM,
  INITIAL_REGISTER_FORM,
  INITIAL_STATE_LOGIN_FORM,
  INITIAL_STATE_REGISTER_FORM,
} from "@/constant/auth.constant";
import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useState } from "react";
import FormInput from "@/components/common/form-input";
import { Loader2 } from "lucide-react";
import { login, register } from "../action";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function SignIn() {
  const [tabs, setTabs] = useState("sign-in")

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchemaForm),
    defaultValues: INITIAL_LOGIN_FORM,
  });

  const [loginState, loginAction, isPendingLogin] = useActionState(
    login,
    INITIAL_STATE_LOGIN_FORM,
  );

  const onSubmitLogin = form.handleSubmit(async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });

    startTransition(() => {
      loginAction(formData);
    });
  });

  useEffect(() => {
    if (loginState?.status === "error") {
      toast.error("Login Failed", {
        description: loginState.errors?._form?.[0],
      });
    }
  }, [loginState]);

 const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchemaForm),
    defaultValues: INITIAL_REGISTER_FORM,
  });

    const [registerState, registerAction, isPendingRegister] = useActionState(
    register,
    INITIAL_STATE_REGISTER_FORM,
  );

    const onSubmitRegister = registerForm.handleSubmit(async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, String(value));
    });
    startTransition(() => {
      registerAction(formData);
    });
  });

  useEffect(() => {
    if (registerState?.status === "error") {
      toast.error("Register Failed", {
        description:
          registerState.errors?._form?.join(" ") ||
          "Please review your details and try again.",
      });
    }
    if (registerState?.status === "success") {
      toast.success("Register Success");
      registerForm.reset()
    }
  }, [registerState]);


  return (
    <div className="flex flex-col gap-6">
      <Card>
       <CardHeader className="relative flex flex-row justify-between pb-0">
  <CardTitle
    onClick={() => setTabs("sign-in")}
    className="w-full cursor-pointer pb-2 text-center text-xl capitalize hover:text-muted-foreground"
  >
    Sign In
  </CardTitle>
  <CardTitle
    onClick={() => setTabs("sign-up")}
    className="w-full cursor-pointer pb-2 text-center text-xl capitalize hover:text-muted-foreground"
  >
    Sign Up
  </CardTitle>

  {/* sliding indicator */}
  <span
    className={cn(
      "absolute bottom-0 left-0 h-0.5 w-1/2 bg-primary transition-transform duration-300 ease-in-out",
      tabs === "sign-in" ? "translate-x-0" : "translate-x-full"
    )}
  />
</CardHeader>
        <CardContent>
          {tabs === "sign-in" && (
   <form onSubmit={onSubmitLogin}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <FormInput
                  form={form}
                  name="email"
                  label="Email"
                  placeholder="Insert email here.."
                  type="email"
                />
                <FormInput
                  form={form}
                  name="password"
                  label="Password"
                  placeholder="****"
                  type="password"
                />
                <Button type="submit" disabled={isPendingLogin}>
                  {isPendingLogin ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    "Login"
                  )}
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <span onClick={()=>setTabs("sign-up")} className="underline underline-offset-4">
                Sign up
              </span>
            </div>
          </form>
          )}
           {tabs === "sign-up" && (
   <form onSubmit={onSubmitRegister}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <FormInput
                  form={registerForm}
                  name="name"
                  label="Name"
                  placeholder="Insert Full name"
                  type="text"
                />
                <FormInput
                  form={registerForm}
                  name="email"
                  label="Email"
                  placeholder="Insert email here.."
                  type="email"
                />
                <FormInput
                  form={registerForm}
                  name="password"
                  label="Password"
                  placeholder="****"
                  type="password"
                />
                <FormInput
                  form={registerForm}
                  name="verify_password"
                  label="Verify Password"
                  placeholder="****"
                  type="password"
                />
                {registerState.status === "error" && (
                  <p className="text-sm text-destructive" role="alert">
                    {registerState.errors?._form?.join(" ") ||
                      "Please review your details and try again."}
                  </p>
                )}
                <Button type="submit" disabled={isPendingRegister} onClick={() => {if(registerState.status === "success"){setTabs("sign-in")}}}>
                  {isPendingRegister ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    "Register"
                  )}
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Alredy have an account?{" "}
              <span onClick={()=>setTabs("sign-in")} className="underline underline-offset-4">
                Sign-in
              </span>
            </div>
          </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
