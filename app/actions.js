'use server';

import { Contact } from '@/models';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// CREATE: Save new contact
export async function createContact(data) {
  await Contact.create({
    name: data.name,
    email: data.email,
    role: data.role,
  });

  revalidatePath('/contacts');
  redirect('/contacts');
}

// UPDATE: Modify existing contact
export async function updateContact(id, data) {
  const contact = await Contact.findByPk(id);
  if (!contact) throw new Error('Contact not found');

  await contact.update({
    name: data.name,
    email: data.email,
    role: data.role,
  });

  revalidatePath('/contacts');
  redirect('/contacts');
}

// DELETE: Remove contact by ID
export async function deleteContact(id) {
  const contact = await Contact.findByPk(id);
  if (contact) {
    await contact.destroy();
  }

  revalidatePath('/contacts');
}