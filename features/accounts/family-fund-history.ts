export type FundHistoryEntry = { account_id: string; entry_role: string; amount_minor: number; currency_code: string };

/** Identify direction from actual ledger entries, never from editable transaction titles. */
export function familyFundMovement(entries: FundHistoryEntry[], fundId: string) {
  const source = entries.find(entry => entry.entry_role === "transfer_out");
  const destination = entries.find(entry => entry.entry_role === "transfer_in");
  if (!source || !destination || source.account_id === destination.account_id) return null;
  const deposit = destination.account_id === fundId;
  if (!deposit && source.account_id !== fundId) return null;
  const fundEntry = deposit ? destination : source;
  return {
    direction: deposit ? "deposit" as const : "withdraw" as const,
    amountMinor: Math.abs(fundEntry.amount_minor),
    currencyCode: fundEntry.currency_code,
    counterpartyId: deposit ? source.account_id : destination.account_id
  };
}
