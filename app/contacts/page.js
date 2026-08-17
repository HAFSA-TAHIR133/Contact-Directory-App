import { Contact } from '@/models';
import Link from 'next/link';
import DeleteContactButton from './DeleteContactButton';
export default async function ContactsPage() {
  const contactsRaw = await Contact.findAll({ order: [['createdAt', 'DESC']] });
  const contacts = contactsRaw.map((c) => c.get({ plain: true }));

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-100">Contact Directory</h1>
          <p className="text-slate-400 text-sm mt-1">Manage all stored contact profiles</p>
        </div>
        <Link
          href="/contacts/add"
          className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:from-violet-500 hover:to-indigo-500 transition shadow-lg shadow-violet-900/40"
        >
          Add Contact
        </Link>
      </div>

      <div className="grid gap-4">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className="flex justify-between items-center p-5 bg-slate-900 border border-slate-800 rounded-2xl shadow-md hover:border-slate-700 transition"
          >
            <div className="flex flex-col gap-1">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                ID #{contact.id}
              </span>
              <h2 className="text-xl font-bold text-slate-100">{contact.name}</h2>
              <p className="text-sm text-slate-400">{contact.email}</p>
              <div className="mt-2">
                <span className="inline-block text-xs font-medium bg-violet-950/80 text-violet-300 border border-violet-800/50 px-2.5 py-1 rounded-md">
                  {contact.role}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/contacts/edit/${contact.id}`}
                className="px-4 py-2 bg-slate-800 border border-slate-700 text-slate-200 text-sm font-medium rounded-xl hover:bg-violet-900/40 hover:text-violet-300 hover:border-violet-700 transition"
              >
                Edit
              </Link>
              <DeleteContactButton contactId={contact.id} contactName={contact.name} />
            </div>
          </div>
        ))}

        {contacts.length === 0 && (
          <div className="text-center py-16 bg-slate-900/50 border border-slate-800 rounded-2xl">
            <p className="text-slate-400 text-lg">No contacts found.</p>
          </div>
        )}
      </div>
    </div>
  );
}