'use client';

import { useMemo } from 'react';
import zxcvbn from 'zxcvbn';

const strengthLevels = [
  { label: 'Very Weak', color: 'bg-red-500' },
  { label: 'Weak', color: 'bg-orange-500' },
  { label: 'Fair', color: 'bg-yellow-500' },
  { label: 'Good', color: 'bg-lime-500' },
  { label: 'Strong', color: 'bg-green-600' },
];

export default function PasswordStrength({ password }: { password: string }) {
  const score = useMemo(
    () => (password ? zxcvbn(password).score : -1),
    [password],
  );

  const strength = score >= 0 ? strengthLevels[score] : null;

  return (
    <div className="mt-2 flex items-center gap-3">
      {/* Filled bar width and color are derived from the zxcvbn score. */}
      <div className="h-1.5 flex-1 rounded-full bg-gray-200">
        {strength && (
          <div
            className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
            style={{ width: `${(score + 1) * 20}%` }}
          />
        )}
      </div>
      {/* Human-readable label mirrors the current strength score. */}
      <span className="text-xs text-gray-500">{strength?.label}</span>
    </div>
  );
}
