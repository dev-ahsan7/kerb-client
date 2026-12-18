import { formatWeight } from '@/lib/format';
import type { AreaStats } from '@/lib/types';

export function AreaTable({ areas }: { areas: AreaStats[] }) {
  return (
    <section className="rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">Service areas</h2>

      {areas.length === 0 ? (
        <p className="mt-4 text-muted-foreground">No requests yet.</p>
      ) : (
        <table className="mt-5 w-full text-sm min-[24rem]:text-[0.95rem]">
          <thead>
            <tr className="text-left text-sm text-muted-foreground">
              <th className="pb-3 font-normal">Area</th>
              <th className="pb-3 text-right font-normal">Requests</th>
              <th className="pb-3 text-right font-normal">Collected</th>
            </tr>
          </thead>
          <tbody>
            {areas.map((area) => (
              <tr key={area._id} className="border-t">
                <th scope="row" className="py-3 pr-3 text-left font-normal">
                  {area.name}
                  <span className="block text-sm text-muted-foreground">{area.city}</span>
                </th>
                <td className="py-3 text-right tabular-nums">{area.requests}</td>
                <td className="py-3 pl-3 text-right whitespace-nowrap tabular-nums">{formatWeight(area.weight)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
