import { ErrorPanel } from '@/components/errors/error-panel';
import { roleHome } from '@/lib/roles';

export default function CustomerNotFound() {
  return (
    <ErrorPanel
      code={404}
      title="We could not find this"
      text="It was deleted, the link is wrong, or it belongs to another account."
      link={{ label: 'Go to my dashboard', href: roleHome.customer }}
    />
  );
}
