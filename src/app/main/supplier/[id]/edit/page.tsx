import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import SupplierForm from "@/app/components/supplier/SupplierForm";

export const dynamic = "force-dynamic";

export default async function EditSupplierPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supplierId = Number(id);

  if (!Number.isInteger(supplierId) || supplierId < 1) notFound();

  const supplier = await prisma.supplier.findUnique({
    where: { id: supplierId },
  });

  if (!supplier) notFound();

  return (
    <>
      <div>
        <Link
          href={`/main/supplier/${supplier.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Kembali ke detail supplier
        </Link>

        <h1 className="mt-3 font-bold text-2xl">Edit Supplier</h1>
        <p className="text-[var(--text-secondary)] text-sm">
          Ubah data {supplier.name}. Kolom bertanda * wajib diisi.
        </p>
      </div>

      <SupplierForm
        supplierId={supplier.id}
        initial={{
          name: supplier.name,
          contactName: supplier.contactName ?? "",
          phone: supplier.phone,
          email: supplier.email ?? "",
          address: supplier.address ?? "",
        }}
      />
    </>
  );
}