// src/pages/Register.jsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, AtSign, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import AuthShell from '../components/features/AuthShell.jsx';
import toast from 'react-hot-toast';

const schema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(60),
    username: z
      .string()
      .min(3, 'Username must be 3-30 characters')
      .max(30)
      .regex(/^[a-z0-9_]+$/, 'Only lowercase letters, numbers, and underscores'),
    email: z.string().email('Enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters').max(100),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (formData) => {
      const { username, email, password, name } = formData;
      const { data } = await api.post('/auth/register', { username, email, password, name });
      return data.data;
    },
    onSuccess: ({ user, accessToken }) => {
      login(user, accessToken);
      toast.success(`Welcome to DevConnect, ${user.name}!`);
      navigate('/');
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Registration failed');
    },
  });

  return (
    <AuthShell title="Join DevConnect" subtitle="Create your developer profile in seconds">
      <form onSubmit={handleSubmit(mutate)} className="space-y-4" id="register-form">
        <Input
          label="Full Name"
          type="text"
          id="register-name"
          placeholder="Jane Doe"
          autoComplete="name"
          leftIcon={<User size={16} />}
          error={errors.name?.message}
          required
          {...register('name')}
        />

        <Input
          label="Username"
          type="text"
          id="register-username"
          placeholder="janedoe"
          autoComplete="username"
          leftIcon={<AtSign size={16} />}
          hint="Lowercase letters, numbers, underscores only"
          error={errors.username?.message}
          required
          {...register('username')}
        />

        <Input
          label="Email"
          type="email"
          id="register-email"
          placeholder="you@example.com"
          autoComplete="email"
          leftIcon={<Mail size={16} />}
          error={errors.email?.message}
          required
          {...register('email')}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          id="register-password"
          placeholder="Min. 6 characters"
          autoComplete="new-password"
          leftIcon={<Lock size={16} />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
          error={errors.password?.message}
          required
          {...register('password')}
        />

        <Input
          label="Confirm Password"
          type={showPassword ? 'text' : 'password'}
          id="register-confirm-password"
          placeholder="Repeat password"
          autoComplete="new-password"
          leftIcon={<Lock size={16} />}
          error={errors.confirmPassword?.message}
          required
          {...register('confirmPassword')}
        />

        <Button
          type="submit"
          isLoading={isPending}
          className="w-full justify-center mt-2"
          id="register-submit"
        >
          Create account
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-[var(--color-text-muted)]">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
};

export default Register;
