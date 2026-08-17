'use client';

import { useForm } from 'react-hook-form';
import { updateContact } from '@/app/actions';
import Link from 'next/link';

export default function EditContactForm({ contact }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: contact.name,
      email: contact.email,
      role: contact.role,
    },
  });

  const onSubmit = async (data) => {
    await updateContact(contact.id, data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div>
        <label className="block text-sm font-semibold text-purple-900 mb-1.5">
          Name
        </label>
        <input
          {...register('name', { required: 'Name is required' })}
          className="w-full p-3 border-2 border-purple-900 rounded-xl bg-white text-gray-900 placeholder-purple-300 focus:outline-none focus:ring-4 focus:ring-purple-400/50 focus:border-purple-600 shadow-sm transition"
          placeholder="Enter full name"
        />
        {errors.name && (
          <p className="text-rose-500 text-xs mt-1.5 font-medium">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-purple-900 mb-1.5">
          Email
        </label>
        <input
          type="email"
          {...register('email', { required: 'Email is required' })}
          className="w-full p-3 border-2 border-purple-900 rounded-xl bg-white text-gray-900 placeholder-purple-300 focus:outline-none focus:ring-4 focus:ring-purple-400/50 focus:border-purple-600 shadow-sm transition"
          placeholder="Enter email address"
        />
        {errors.email && (
          <p className="text-rose-500 text-xs mt-1.5 font-medium">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-purple-900 mb-1.5">
          Role
        </label>
        <input
          {...register('role', { required: 'Role is required' })}
          className="w-full p-3 border-2 border-purple-900 rounded-xl bg-white text-gray-900 placeholder-purple-300 focus:outline-none focus:ring-4 focus:ring-purple-400/50 focus:border-purple-600 shadow-sm transition"
          placeholder="e.g. Software Engineer"
        />
        {errors.role && (
          <p className="text-rose-500 text-xs mt-1.5 font-medium">{errors.role.message}</p>
        )}
      </div>

      <div className="flex gap-3 justify-end mt-4">
        <Link
          href="/contacts"
          className="px-5 py-2.5 border-2 border-purple-900 rounded-xl text-purple-950 font-semibold hover:bg-purple-100/50 transition hover:cursor-pointer"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-2.5 bg-gradient-to-r from-violet-700 to-purple-800 text-white rounded-xl font-semibold hover:from-violet-600 hover:to-purple-700 disabled:opacity-50 transition shadow-lg shadow-purple-900/30 hover:cursor-pointer"
        >
          {isSubmitting ? 'Updating...' : 'Update Contact'}
        </button>
      </div>
    </form>
  );
}