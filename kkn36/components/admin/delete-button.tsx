"use client";
import { useFormStatus } from "react-dom";
import { Trash2 } from "lucide-react";

function Button({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} aria-label={`Hapus ${label}`} className="btn !px-3 !py-2 text-red-700 hover:bg-red-50"
      onClick={(e) => { if (!confirm(`Hapus "${label}"? Tindakan ini tidak bisa dibatalkan.`)) e.preventDefault(); }}>
      <Trash2 className="size-4" />{pending ? "Menghapus…" : "Hapus"}
    </button>
  );
}
export function DeleteButton({ action, label }: { action: () => Promise<void>; label: string }) {
  return <form action={action}><Button label={label} /></form>;
}
