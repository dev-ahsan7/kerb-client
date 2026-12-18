import type { Metadata } from 'next';
import { CenterForm } from '@/components/admin/center-form';
import { RecycledWaste } from '@/components/admin/recycled-waste';
import { BackLink } from '@/components/dashboard/back-link';
import { ConfirmButton } from '@/components/dashboard/confirm-button';
import { getCenter } from '@/lib/api';

export const metadata: Metadata = { title: 'Edit recycling center' };

export default async function EditCenterPage({
  params,
}: PageProps<'/admin/recycling-centers/[id]'>) {
  const { id } = await params;
  const center = await getCenter(id);

  return (
    <>
      <BackLink href="/admin/recycling-centers">Recycling centers</BackLink>
      <h1 className="mt-4 mb-6 text-2xl break-words sm:text-3xl">{center.name}</h1>
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1fr_24rem]">
        <CenterForm center={center} />

        <div className="space-y-4">
          {center.received > 0 && (
            <RecycledWaste
              collected={center.received}
              recycled={center.recycled}
              notRecycled={center.notRecycled}
            />
          )}
          <section className="rounded-[2rem] bg-card p-5 sm:p-8">
            {center.requests > 0 ? (
              <>
                <h2 className="text-lg">
                  Used in {center.requests} {center.requests === 1 ? 'request' : 'requests'}
                </h2>
                <p className="mt-2 leading-7 text-muted-foreground">
                  A used center cannot be deleted, only turned off.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-lg">Not used yet</h2>
                <p className="mt-2 mb-5 leading-7 text-muted-foreground">
                  No waste went to this center, so you can delete it.
                </p>
                <ConfirmButton
                  label="Delete center"
                  title="Delete this center?"
                  text={`Operators cannot choose ${center.name} any more. You cannot undo this.`}
                  method="DELETE"
                  path={`/admin/recycling-centers/${center._id}`}
                  successMessage="The center is deleted."
                  nextPage="/admin/recycling-centers"
                />
              </>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
