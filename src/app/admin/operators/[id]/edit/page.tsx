import type { Metadata } from 'next';
import { OperatorForm } from '@/components/admin/operator-form';
import { BackLink } from '@/components/dashboard/back-link';
import { ConfirmButton } from '@/components/dashboard/confirm-button';
import { getOperator } from '@/lib/api';

export const metadata: Metadata = { title: 'Edit operator' };

const formatRequests = (count: number) => (count === 1 ? '1 request' : `${count} requests`);

export default async function EditOperatorPage({ params }: PageProps<'/admin/operators/[id]/edit'>) {
  const { id } = await params;
  const operator = await getOperator(id);

  return (
    <>
      <BackLink href={`/admin/operators/${id}`}>{operator.name}</BackLink>
      <h1 className="mt-4 mb-6 text-2xl sm:text-3xl">Edit operator</h1>
      <OperatorForm operator={operator}>
        <section className="rounded-[2rem] bg-card p-5 sm:p-8">
          {operator.assigned > 0 ? (
            <>
              <h2 className="text-lg">{formatRequests(operator.assigned)} in total</h2>
              <p className="mt-2 max-w-xl leading-7 text-muted-foreground">
                {operator.open > 0 &&
                  `${formatRequests(operator.open)} still open. Before you turn this account off, give them to another operator. `}
                An operator with requests cannot be deleted, only turned off.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-lg">No requests yet</h2>
              <p className="mt-2 mb-5 leading-7 text-muted-foreground">
                This operator never had a request, so you can delete the account.
              </p>
              <ConfirmButton
                label="Delete operator"
                title="Delete this operator?"
                text={`${operator.name} will not be able to log in any more. You cannot undo this.`}
                method="DELETE"
                path={`/admin/operators/${id}`}
                successMessage="The operator is deleted."
                nextPage="/admin/operators"
              />
            </>
          )}
        </section>
      </OperatorForm>
    </>
  );
}
