// src/pages/ResetPassword.jsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import api from '../api/axios.js';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import AuthShell from '../components/features/AuthShell.jsx';
import toast from 'react-hot-toast';

const schema = z
  .object({
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Confirm password is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords must match',
    path: ['confirmPassword'],
  });

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      const response = await api.post('/auth/reset-password', {
        token,
        password: data.password,
      });
      return response.data;
    },
    onSuccess: () => {
      toast.success('Your password has been reset successfully! Please sign in.', { duration: 5000 });
      navigate('/login');
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Token is invalid or expired. Request a new link.');
    },
  });

  if (!token) {
    return (
      <AuthShell title="Invalid Request" subtitle="No password reset token was provided">
        <Link to="/forgot-password" className="btn-primary inline-flex justify-center w-full">
          Request new reset link
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Create New Password" subtitle="Choose a strong password for your account">
      <form onSubmit={handleSubmit(mutate)} className="space-y-4" id="reset-password-form">
        <Input
          label="New Password"
          type={showPassword ? 'text' : 'password'}
          id="reset-password"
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
          label="Confirm New Password"
          type={showPassword ? 'text' : 'password'}
          id="reset-confirm-password"
          placeholder="Repeat new password"
          autoComplete="new-password"
          leftIcon={<Lock size={16} />}
          error={errors.confirmPassword?.message}
          required
          {...register('confirmPassword')}
        />

        <Button
          type="submit"
          isLoading={isPending}
          className="w-full justify-center"
          id="reset-submit"
        >
          Reset Password
        </Button>
      </form>
    </AuthShell>
  );
};

export default ResetPassword;
