'use server';

import type { RegisterSchemaType } from '@/schemas/auth.schema';
import { ROUTE_API_V1 } from '@/lib/api';
import { getMyToken } from '@/utilites';
import {
  changePasswordSchema,
  type ChangePasswordSchemaType,
} from '@/schemas/changePassword.schema';
import {
  forgotPasswordEmailSchema,
  resetPasswordSchema,
  verifyResetCodeSchema,
} from '@/schemas/account.schema';

export async function userRegister(values: RegisterSchemaType) {
  try {
    const response = await fetch(`${ROUTE_API_V1}/auth/signup`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(values),
      cache: 'no-store',
    });
    const data = await response.json();
    return {
      ok: response.ok,
      message: data.message ?? 'Account registration completed.',
    };
  } catch {
    return { ok: false, message: 'Could not reach the account service.' };
  }
}

export async function requestPasswordReset(email: string) {
  const validation = forgotPasswordEmailSchema.safeParse({
    email: email.trim(),
  });
  if (!validation.success) {
    return {
      ok: false,
      message:
        validation.error.issues[0]?.message ?? 'Enter a valid email address.',
    };
  }

  try {
    const response = await fetch(`${ROUTE_API_V1}/auth/forgotPasswords`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: validation.data.email }),
      cache: 'no-store',
    });
    const data = await response.json();
    if (!response.ok || data.status === 'error' || data.status === 'fail') {
      return {
        ok: false,
        message: data.message ?? 'Could not send the reset code.',
      };
    }
    return {
      ok: true,
      message: data.message ?? 'Reset code sent to your email.',
    };
  } catch {
    return { ok: false, message: 'Could not reach the password service.' };
  }
}

export async function verifyPasswordResetCode(resetCode: string) {
  const validation = verifyResetCodeSchema.safeParse({ resetCode });
  if (!validation.success) {
    return {
      ok: false,
      message:
        validation.error.issues[0]?.message ?? 'Enter the 6-digit reset code.',
    };
  }

  try {
    const response = await fetch(`${ROUTE_API_V1}/auth/verifyResetCode`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ resetCode: validation.data.resetCode }),
      cache: 'no-store',
    });
    const data = await response.json();
    if (!response.ok || data.status === 'error' || data.status === 'fail') {
      return {
        ok: false,
        message: data.message ?? 'The reset code is invalid or expired.',
      };
    }
    return {
      ok: true,
      message: data.message ?? 'Reset code verified.',
    };
  } catch {
    return { ok: false, message: 'Could not reach the password service.' };
  }
}

export async function resetAccountPassword(email: string, newPassword: string) {
  const emailValidation = forgotPasswordEmailSchema.safeParse({
    email: email.trim(),
  });
  const passwordValidation = resetPasswordSchema.safeParse({
    password: newPassword,
    rePassword: newPassword,
  });
  if (!emailValidation.success) {
    return {
      ok: false,
      message:
        emailValidation.error.issues[0]?.message ??
        'Enter a valid email address.',
    };
  }
  if (!passwordValidation.success) {
    return {
      ok: false,
      message:
        passwordValidation.error.issues[0]?.message ??
        'Check your new password.',
    };
  }

  try {
    const response = await fetch(`${ROUTE_API_V1}/auth/resetPassword`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        email: emailValidation.data.email,
        newPassword: passwordValidation.data.password,
      }),
      cache: 'no-store',
    });
    const data = await response.json();
    if (!response.ok || data.status === 'error' || data.status === 'fail') {
      return {
        ok: false,
        message: data.message ?? 'Could not reset your password.',
      };
    }
    return {
      ok: true,
      message: data.message ?? 'Password reset completed.',
    };
  } catch {
    return { ok: false, message: 'Could not reach the password service.' };
  }
}

export async function changeLoggedUserPassword(
  values: ChangePasswordSchemaType,
) {
  const validation = changePasswordSchema.safeParse(values);
  if (!validation.success) {
    return {
      ok: false,
      message:
        validation.error.issues[0]?.message ?? 'Check your password fields.',
    };
  }

  let token: string | null;
  try {
    token = await getMyToken();
  } catch {
    token = null;
  }
  if (!token) return { ok: false, message: 'Sign in to change your password.' };

  try {
    const response = await fetch(`${ROUTE_API_V1}/users/changeMyPassword`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json', token },
      body: JSON.stringify(validation.data),
      cache: 'no-store',
    });
    const data = await response.json();
    if (!response.ok || data.status === 'error' || data.status === 'fail') {
      return {
        ok: false,
        message: data.message ?? 'Could not update your password.',
      };
    }
    return {
      ok: true,
      message: data.message ?? 'Password updated successfully.',
    };
  } catch {
    return { ok: false, message: 'Could not reach the password service.' };
  }
}

export async function verifyRouteToken() {
  let token: string | null;
  try {
    token = await getMyToken();
  } catch {
    token = null;
  }
  if (!token) return { ok: false };

  try {
    const response = await fetch(`${ROUTE_API_V1}/auth/verifyToken`, {
      method: 'GET',
      headers: { token },
      cache: 'no-store',
    });
    const data = await response.json();
    return { ok: response.ok, user: data.decoded ?? data.data ?? null };
  } catch {
    return { ok: false };
  }
}
