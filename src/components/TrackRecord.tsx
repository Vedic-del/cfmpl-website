import { formatUsdMn, keyTransactions, trackRecordNote } from "@/content/clients";

/** Selected transactions from the firm's Corporate Profile, largest first. */
export function TrackRecord() {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse sm:min-w-[640px] text-left text-[14.5px]">
          <caption className="sr-only">Selected transactions, largest first. {trackRecordNote}</caption>
          <thead>
            <tr className="border-b border-ink">
              <th scope="col" className="py-3 pr-6 font-display text-[14px] font-medium">Client</th>
              <th scope="col" className="hidden py-3 pr-6 font-display text-[14px] font-medium sm:table-cell">Transaction</th>
              <th scope="col" className="py-3 text-right font-display text-[14px] font-medium">Deal size</th>
            </tr>
          </thead>
          <tbody>
            {keyTransactions.map((t, i) => (
              <tr key={`${t.client}-${t.nature}-${i}`} className="border-b border-line align-top">
                <td className="py-3.5 pr-4 text-ink sm:pr-6">
                  {t.client}
                  <span className="mt-1 block text-[13.5px] text-grey sm:hidden">{t.nature}</span>
                </td>
                <td className="hidden py-3.5 pr-6 text-grey sm:table-cell">{t.nature}</td>
                <td className="num py-3.5 text-right whitespace-nowrap text-ink">{formatUsdMn(t.usdMn)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[13px] text-grey">{trackRecordNote}</p>
    </div>
  );
}
