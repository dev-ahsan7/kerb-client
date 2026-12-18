import type { Metadata } from 'next';
import { AreaForm } from '@/components/admin/area-form';
import { BackLink } from '@/components/dashboard/back-link';
import { ConfirmButton } from '@/components/dashboard/confirm-button';
import { getAdminArea, getCities } from '@/lib/api';

export const metadata: Metadata = { title: 'Edit service area' };

export default async function EditAreaPage({ params }: PageProps<'/admin/areas/[id]'>) {
  const { id } = await params;
  const [area, cities] = await Promise.all([getAdminArea(id), getCities()]);

  return (
    <>
      <BackLink href="/admin/areas">Service areas</BackLink>
      <h1 className="mt-4 mb-6 text-2xl break-words sm:text-3xl">{area.name}</h1>
      <AreaForm area={area} cities={cities}>
        <section className="rounded-[2rem] bg-card p-5 sm:p-6">
          {area.requests > 0 ? (
            <>
              <h2 className="text-lg">
                Used in {area.requests} {area.requests === 1 ? 'request' : 'requests'}
              </h2>
              <p className="mt-2 leading-7 text-muted-foreground">
                {area.open > 0 &&
                  `${area.open} still open. They are still collected when you turn the area off. `}
                A used area cannot be deleted, only turned off.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-lg">Not used yet</h2>
              <p className="mt-2 mb-5 leading-7 text-muted-foreground">
                No request comes from this area, so you can delete it.
              </p>
              <ConfirmButton
                label="Delete area"
                title="Delete this area?"
                text={`${area.name} will be gone from the website. You cannot undo this.`}
                method="DELETE"
                path={`/admin/areas/${area._id}`}
                successMessage="The area is deleted."
                nextPage="/admin/areas"
              />
            </>
          )}
        </section>
      </AreaForm>
    </>
  );
}
