import { Contact } from '@/models';
import EditContactForm from './EditContactForm';
import { notFound } from 'next/navigation';

export default async function EditContactPage({ params }) {
  const { id } = await params;
  const contactRaw = await Contact.findByPk(id);

  if (!contactRaw) {
    notFound();
  }

  const contact = contactRaw.get({ plain: true });

  return (
    <div className="max-w-md mx-auto p-6 bg-white border rounded-lg shadow-sm mt-8">
      <h1 className="text-xl font-bold mb-4 text-purple-900">Edit Contact</h1>
      <EditContactForm contact={contact} />
    </div>
  );
}