import type { ExchangeStatus } from '../api/types';

export default function StatusBadge({ status }: { status: ExchangeStatus }) {
  return <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>;
}
