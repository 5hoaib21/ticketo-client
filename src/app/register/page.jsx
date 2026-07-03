"use client";

import Link from "next/link";
import {
  Card,
  CardHeader,
  CardContent as CardBody,
  Input,
  Button,
  Label,
  Form,
  
} from "@heroui/react";
import { FaUser, FaEnvelope, FaLock, FaImage, FaGoogle } from "react-icons/fa";
import Logo from "@/components/Logo";
import { useForm } from "react-hook-form";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/utils/uploadImage";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const router = useRouter();

  const onSubmit = async (data) => {
    const imageFile = data.image[0];
    const imageUrl = await uploadImage(imageFile);
    const { data: signUpData , error: signUpError} = await authClient.signUp.email({
       email: data.email,
       password: data.password,
       name: data.name,
       image: imageUrl,
       role: data.role
    })
    if(signUpError) {
      throw new Error(signUpError.message);
    }
    toast.success('Account created successfully');
    router.push('/');
    reset();
  };

  return (
    <Card className="w-full max-w-lg mx-auto border border-white/5 bg-slate-950/70 backdrop-blur-xl shadow-2xl p-4 my-20">
      <CardHeader className="flex flex-col gap-1 items-center pb-6 text-center">
        <Logo />
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-pink-500 bg-clip-text text-transparent">
          Create an Account
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Join Ticketo to book premium events or host your own organization.
        </p>
      </CardHeader>
      <CardBody className="gap-4">
        <Form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
          <Label htmlFor="name">Full Name</Label>
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          <Input
            {...register("name", { required: "name is required" })}
            id="name"
            placeholder="John Doe"
            labelplacement="outside"
            startcontent={<FaUser className="text-slate-400 text-sm" />}
            className="w-full bg-slate-900/50 border-white/10 hover:border-pink-500/50 focus-within:!border-pink-500"
          />
          <Label htmlFor="email">Email Address</Label>
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          <Input
            {...register("email", { required: "email is required" })}
            id="email"
            placeholder="john@example.com"
            type="email"
            labelplacement="outside"
            startcontent={<FaEnvelope className="text-slate-400 text-sm" />}
            className="w-full bg-slate-900/50 border-white/10 hover:border-pink-500/50 focus-within:!border-pink-500"
          />
          <Label htmlFor="image">Profile Image URL</Label>
          {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
          <Input
            {...register("image", { required: "image is required" })}
            type="file"
            // onChange={handleImageUpload}
            accept="image/*"
            id="image"
            placeholder="https://example.com/avatar.jpg"
            labelplacement="outside"
            startcontent={<FaImage className="text-slate-400 text-sm" />}
            className="w-full bg-slate-900/50 border-white/10 hover:border-pink-500/50 focus-within:!border-pink-500"
          />

          <Label htmlFor="password">Password</Label>
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          <Input
            {...register("password", {
              required: "password is required"
            })}
            id="password"
            placeholder="••••••••"
            type="password"
            labelplacement="outside"
            startcontent={<FaLock className="text-slate-400 text-sm" />}
            className="w-full bg-slate-900/50 border-white/10 hover:border-pink-500/50 focus-within:!border-pink-500"
          />

          <div className="flex flex-col gap-2 w-full">
            <Label
              htmlFor="role"
              className="text-sm font-semibold text-slate-300"
            >
              Select Role
            </Label>
            {/* <Select
            //   {...register("role", { required: "role is required" })}
              id="role"
              aria-label="Select Role"
              placeholder="Select Role"
              className="w-full"
            >
              <SelectTrigger className="w-full flex items-center justify-between bg-slate-900/50 border border-white/10 rounded-xl px-3 h-11 text-white text-sm">
                <SelectValue />
                <SelectIndicator />
              </SelectTrigger>
              <SelectPopover className="bg-slate-950 border border-white/10 rounded-xl shadow-2xl p-1 min-w-[200px]">
                <ListBox className="outline-none">
                  <ListBoxItem
                  value={'attendee'}
                    key="attendee"
                    id="attendee"
                    textValue="Attendee"
                    className="p-2 text-white hover:bg-pink-500/20 rounded-lg cursor-pointer"
                  >
                    Attendee (Browse & Book Tickets)
                  </ListBoxItem>
                  <ListBoxItem
                  value={'organizer'}
                    key="organizer"
                    id="organizer"
                    textValue="Organizer"
                    className="p-2 text-white hover:bg-pink-500/20 rounded-lg cursor-pointer"
                  >
                    Organizer (Create & Host Events)
                  </ListBoxItem>
                </ListBox>
              </SelectPopover>
            </Select> */}

                <select
                // {errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}
                id="role"
                {...register('role', {required: 'role is required'})} className="w-full bg-slate-900/50 border-white/10 hover:border-pink-500/50 focus-within:!border-pink-500 p-3">
                    <option value="attendee">Attendee</option>
                    <option value="organizer">Organizer</option>
                </select>

          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-indigo-600 text-white font-bold h-12 shadow-lg shadow-pink-500/10 hover:shadow-pink-500/20"
            radius="lg"
          >
            Create Account
          </Button>
        </Form>

        <div className="flex items-center my-4">
          <div className="flex-grow border-t border-white/5" />
          <span className="mx-4 text-xs text-slate-500 font-semibold uppercase">
            Or Sign Up With
          </span>
          <div className="flex-grow border-t border-white/5" />
        </div>

        <Button
          variant="bordered"
          className="w-full border-white/10 hover:bg-white/5 hover:border-white/20 text-white font-semibold h-11"
          radius="lg"
          startcontent={<FaGoogle className="text-pink-500" />}
        >
          Google OAuth
        </Button>

        <p className="text-center text-sm text-slate-400 mt-6">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-pink-500 hover:text-pink-400 font-semibold hover:underline"
          >
            Log In
          </Link>
        </p>
      </CardBody>
    </Card>
  );
}
