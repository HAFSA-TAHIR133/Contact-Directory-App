'use client';

import { useState } from 'react';
import { deleteContact } from '@/app/actions';
import { toast } from '@/components/ui/toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function DeleteContactButton({ contactId, contactName }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteContact(contactId);
      toast.add({
        title: 'Contact deleted',
        description: `${contactName || 'Contact'} was successfully removed.`,
        type: 'success',
      });
    } catch (error) {
      toast.add({
        title: 'Error',
        description: 'Failed to delete contact. Please try again.',
        type: 'error',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button
          type="button"
          className="px-4 py-2 bg-rose-950/60 border border-rose-900/60 text-rose-300 text-sm font-medium rounded-xl hover:bg-rose-900 hover:text-white transition shadow-sm"
        >
          Delete
        </button>
      </AlertDialogTrigger>

      {/* Styled white card modal with dark purple borders & shadow */}
      <AlertDialogContent className="bg-slate-50 border-2 border-purple-900 rounded-2xl shadow-2xl shadow-purple-950/40 text-slate-900 max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-extrabold text-purple-950">
            Are you absolutely sure?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-slate-600 text-sm mt-1">
            This action cannot be undone. This will permanently delete{' '}
            <span className="text-purple-950 font-bold">{contactName}</span> from your database.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-4 flex gap-3">
          <AlertDialogCancel className="px-5 py-2.5 border-2 border-purple-900 rounded-xl text-purple-950 font-semibold hover:bg-purple-100/50 transition">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isDeleting}
            className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-semibold disabled:opacity-50 transition shadow-lg shadow-rose-900/30 border-none"
          >
            {isDeleting ? 'Deleting...' : 'Delete Contact'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}