'use client';

import Link from 'next/link';
import { useEffect, useState, useTransition } from 'react';
import { useSession } from 'next-auth/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ChevronRight,
  LockKeyhole,
  MapPin,
  Plus,
  Save,
  Settings,
  Trash2,
  UserRound,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  addMyAddress,
  getMyAddresses,
  removeMyAddress,
  updateMyProfile,
} from '@/actions/profile.action';
import { changeLoggedUserPassword } from '@/actions/auth.action';
import type { AddressType } from '@/api/types/address.type';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  addressSchema,
  profileSchema,
  type AddressSchemaType,
  type ProfileSchemaType,
} from '@/schemas/account.schema';
import {
  changePasswordSchema,
  type ChangePasswordSchemaType,
} from '@/schemas/changePassword.schema';

export default function ProfileDashboard() {
  const { data: session } = useSession();
  const [addresses, setAddresses] = useState<AddressType[]>([]);
  const [pending, startTransition] = useTransition();
  const [addressFormOpen, setAddressFormOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'addresses' | 'settings'>('addresses');

  const profileForm = useForm<ProfileSchemaType>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: session?.user?.name ?? '',
      email: session?.user?.email ?? '',
      phone: '',
    },
  });
  const addressForm = useForm<AddressSchemaType>({
    resolver: zodResolver(addressSchema),
    defaultValues: { name: '', details: '', phone: '', city: '' },
  });
  const passwordForm = useForm<ChangePasswordSchemaType>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', password: '', rePassword: '' },
  });

  const { reset: resetProfileForm, getValues: getProfileValues } = profileForm;
  useEffect(() => {
    resetProfileForm({
      name: session?.user?.name ?? '',
      email: session?.user?.email ?? '',
      phone: getProfileValues('phone'),
    });
  }, [
    session?.user?.name,
    session?.user?.email,
    resetProfileForm,
    getProfileValues,
  ]);

  useEffect(() => {
    getMyAddresses().then((result) => {
      if (result.ok && Array.isArray(result.data)) setAddresses(result.data);
    });
  }, []);

  useEffect(() => {
    // Deep links from account navigation select the matching profile section.
    const syncSectionWithHash = () => {
      setActiveSection(window.location.hash === '#profile' || window.location.hash === '#security' ? 'settings' : 'addresses');
    };
    syncSectionWithHash();
    window.addEventListener('hashchange', syncSectionWithHash);
    return () => window.removeEventListener('hashchange', syncSectionWithHash);
  }, []);

  const saveProfile = profileForm.handleSubmit((values) => {
    startTransition(async () => {
      const result = await updateMyProfile(values);
      if (result.ok) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  });

  const saveAddress = addressForm.handleSubmit((values) => {
    startTransition(async () => {
      const result = await addMyAddress(values);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      setAddressFormOpen(false);
      addressForm.reset();
      const updated = await getMyAddresses();
      if (updated.ok && Array.isArray(updated.data)) setAddresses(updated.data);
    });
  });

  const savePassword = passwordForm.handleSubmit((values) => {
    startTransition(async () => {
      const result = await changeLoggedUserPassword(values);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      passwordForm.reset();
    });
  });

  function deleteAddress(id: string) {
    startTransition(async () => {
      const result = await removeMyAddress(id);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }

      setAddresses((items) => items.filter((item) => item._id !== id));
      toast.success('Address removed.');
    });
  }

  return (
    <main className="min-h-screen bg-slate-50/70 pb-10">
      {/* Bright account banner anchors the profile area, as shown in the reference. */}
      <section className="bg-gradient-to-r from-[#0eaa4b] to-[#32d36d] text-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-white/85">
            <Link href="/" className="hover:text-white">Home</Link><span>/</span><span className="text-white">My Account</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-2xl border border-white/15 bg-white/20 text-white shadow-sm"><UserRound className="size-7 fill-current" /></span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">My Account</h1>
              <p className="mt-1 text-sm text-white/90">Manage your addresses and account settings</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-8 lg:px-8">
        {/* Account sidebar */}
        <aside className="h-fit overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <h2 className="border-b border-slate-100 px-5 py-4 text-base font-bold text-slate-900">
            My Account
          </h2>
          <nav aria-label="Account sections" className="space-y-1 p-2">
            <Link
              href="#addresses"
              onClick={() => setActiveSection('addresses')}
              className={`group flex min-h-12 items-center justify-between rounded-xl px-4 text-sm transition-colors ${activeSection === 'addresses' ? 'bg-green-50 font-semibold text-green-700' : 'font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <span className="flex items-center gap-3">
                {activeSection === 'addresses' ? <span className="flex size-8 items-center justify-center rounded-lg bg-green-600 text-white"><MapPin className="size-4" /></span> : <MapPin className="size-4 text-slate-400" />} My Addresses
              </span>
              <ChevronRight className="size-4 text-slate-400 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#profile"
              onClick={() => setActiveSection('settings')}
              className={`group flex min-h-12 items-center justify-between rounded-xl px-4 text-sm transition-colors ${activeSection === 'settings' ? 'bg-green-50 font-semibold text-green-700' : 'font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <span className="flex items-center gap-3">
                {activeSection === 'settings' ? <span className="flex size-8 items-center justify-center rounded-lg bg-green-600 text-white"><Settings className="size-4" /></span> : <Settings className="size-4 text-slate-400" />}{' '}
                Settings
              </span>
              <ChevronRight className={`size-4 ${activeSection === 'settings' ? 'text-green-600' : 'text-slate-400'}`} />
            </Link>
          </nav>
        </aside>

        <div className="min-w-0 space-y-6">
          {/* Page title  */}
          <header className="pb-1">
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-[28px]">
              {activeSection === 'addresses' ? 'My Addresses' : 'Account Settings'}
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 sm:text-base">
              {activeSection === 'addresses' ? 'Manage your saved delivery addresses' : 'Update your profile information and change your password'}
            </p>
          </header>

          {activeSection === 'settings' && (
            <>
          <section
            id="profile"
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
          >
            <div className="p-5 sm:p-8 lg:p-9">
              {/* Profile form updates */}
              <div className="mb-6 flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                  <UserRound className="size-6 fill-current" />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-slate-950">
                    Profile Information
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Update your personal details
                  </p>
                </div>
              </div>
              <form onSubmit={saveProfile} className="grid gap-4">
                <Field data-invalid={!!profileForm.formState.errors.name}>
                  <FieldLabel htmlFor="profile-name">Full name</FieldLabel>
                  <Input
                    id="profile-name"
                    autoComplete="name"
                    aria-invalid={!!profileForm.formState.errors.name}
                    className="h-12 rounded-xl border-slate-200 bg-white px-4 text-sm shadow-none outline-none focus-visible:border-green-600 focus-visible:ring-0 focus-visible:ring-offset-0"
                    {...profileForm.register('name')}
                  />
                  <FieldError errors={[profileForm.formState.errors.name]} />
                </Field>
                <Field data-invalid={!!profileForm.formState.errors.email}>
                  <FieldLabel htmlFor="profile-email">Email address</FieldLabel>
                  <Input
                    id="profile-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!profileForm.formState.errors.email}
                    className="h-12 rounded-xl border-slate-200 bg-white px-4 text-sm shadow-none outline-none focus-visible:border-green-600 focus-visible:ring-0 focus-visible:ring-offset-0"
                    {...profileForm.register('email')}
                  />
                  <FieldError errors={[profileForm.formState.errors.email]} />
                </Field>
                <Field data-invalid={!!profileForm.formState.errors.phone}>
                  <FieldLabel htmlFor="profile-phone">Phone number</FieldLabel>
                  <Input
                    id="profile-phone"
                    type="tel"
                    autoComplete="tel"
                    aria-invalid={!!profileForm.formState.errors.phone}
                    className="h-12 rounded-xl border-slate-200 bg-white px-4 text-sm shadow-none outline-none focus-visible:border-green-600 focus-visible:ring-0 focus-visible:ring-offset-0"
                    {...profileForm.register('phone')}
                  />
                  <FieldError errors={[profileForm.formState.errors.phone]} />
                </Field>
                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={pending}
                    className="h-12 min-w-44 cursor-pointer rounded-xl bg-green-600 px-6 font-semibold text-white shadow-[0_8px_16px_rgba(22,163,74,0.18)] hover:bg-green-700"
                  >
                    <Save className="size-4" /> Save changes
                  </Button>
                </div>
              </form>
            </div>
    
            <section
              aria-labelledby="account-information-heading"
              className="border-t border-slate-100 bg-slate-50/80 px-5 py-6 sm:px-8 lg:px-9"
            >
              <h3
                id="account-information-heading"
                className="mb-4 text-base font-bold text-slate-900"
              >
                Account Information
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="text-slate-500">User ID</dt>
                  <dd className="max-w-full break-all font-mono text-xs text-slate-700 sm:text-sm">
                    {session?.id ?? '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Role</dt>
                  <dd>
                    <span className="rounded-lg bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700">
                      User
                    </span>
                  </dd>
                </div>
              </dl>
            </section>
          </section>

          {/* Password form  */}
          <section
            id="security"
            className="scroll-mt-24 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-8 lg:p-9"
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <LockKeyhole className="size-6" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Change Password
                </h2>
                <p className="mt-0.5 text-sm text-slate-500">
                  Update your account password
                </p>
              </div>
            </div>
            <form onSubmit={savePassword} className="grid gap-4">
              {(
                [
                  [
                    'currentPassword',
                    'Current Password',
                    'current-password',
                    'Enter your current password',
                  ],
                  [
                    'password',
                    'New Password',
                    'new-password',
                    'Enter your new password',
                  ],
                  [
                    'rePassword',
                    'Confirm New Password',
                    'new-password',
                    'Confirm your new password',
                  ],
                ] as const
              ).map(([name, label, autoComplete, placeholder]) => (
                <Field
                  key={name}
                  data-invalid={!!passwordForm.formState.errors[name]}
                >
                  <FieldLabel
                    htmlFor={`password-${name}`}
                    className="mb-1.5 text-sm font-medium text-slate-700"
                  >
                    {label}
                  </FieldLabel>
                  <Input
                    id={`password-${name}`}
                    type="password"
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={!!passwordForm.formState.errors[name]}
                    className="h-12 rounded-xl border-slate-200 bg-white px-4 text-sm shadow-none outline-none focus-visible:border-green-600 focus-visible:ring-0 focus-visible:ring-offset-0"
                    {...passwordForm.register(name)}
                  />
                  {name === 'password' && (
                    <p className="mt-1 text-xs text-slate-500">
                      Must be at least 8 characters
                    </p>
                  )}
                  <FieldError errors={[passwordForm.formState.errors[name]]} />
                </Field>
              ))}
              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={pending}
                  className="h-12 min-w-52 cursor-pointer rounded-xl bg-amber-600 px-6 font-semibold text-white shadow-[0_8px_16px_rgba(217,119,6,0.2)] hover:bg-amber-700"
                >
                  <LockKeyhole className="size-4" /> Change Password
                </Button>
              </div>
            </form>
          </section>
            </>
          )}

          {/* Address  */}
          {activeSection === 'addresses' && (
          <section
            id="addresses"
            className="scroll-mt-24 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  My addresses
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Saved delivery locations for checkout.
                </p>
              </div>
              <Button
                type="button"
                onClick={() => setAddressFormOpen((open) => !open)}
                className="bg-primary text-white hover:bg-primary-dark"
              >
                <Plus className="size-4" /> Add address
              </Button>
            </div>

            {/* New address fields  */}
            {addressFormOpen && (
              <form
                onSubmit={saveAddress}
                className="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2"
              >
                {(
                  [
                    ['name', 'Address name'],
                    ['city', 'City'],
                    ['phone', 'Phone'],
                    ['details', 'Street and details'],
                  ] as const
                ).map(([name, label]) => (
                  <Field
                    key={name}
                    data-invalid={!!addressForm.formState.errors[name]}
                  >
                    <FieldLabel htmlFor={`address-${name}`}>{label}</FieldLabel>
                    <Input
                      id={`address-${name}`}
                      aria-invalid={!!addressForm.formState.errors[name]}
                      className="h-12 rounded-xl border-slate-200 bg-white px-4 text-sm shadow-none outline-none focus-visible:border-green-600 focus-visible:ring-0 focus-visible:ring-offset-0"
                      {...addressForm.register(name)}
                    />
                    <FieldError errors={[addressForm.formState.errors[name]]} />
                  </Field>
                ))}
                <Button
                  type="submit"
                  disabled={pending}
                  className="h-11 bg-primary text-white hover:bg-primary-dark sm:col-span-2"
                >
                  Save address
                </Button>
              </form>
            )}

            {/* Saved addresses  */}
            {addresses.length ? (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {addresses.map((item) => (
                  <article
                    key={item._id}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.details}, {item.city}
                        </p>
                        <p className="mt-2 text-xs text-slate-500">
                          {item.phone}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Remove address"
                        disabled={pending}
                        onClick={() => deleteAddress(item._id)}
                        className="text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            ) : !addressFormOpen ? (
              <div className="mt-5 flex min-h-80 flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white px-5 py-10 text-center shadow-sm">
                <span className="flex size-20 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <MapPin className="size-8 fill-current" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">No Addresses Yet</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Add your first delivery address to make checkout faster and easier.</p>
                <Button type="button" onClick={() => setAddressFormOpen(true)} className="mt-5 min-h-12 rounded-xl bg-primary px-6 font-semibold text-white shadow-sm shadow-green-900/15 hover:bg-primary-dark">
                  <Plus className="size-4" /> Add Your First Address
                </Button>
              </div>
            ) : null}
          </section>
          )}
        </div>
      </div>
    </main>
  );
}
