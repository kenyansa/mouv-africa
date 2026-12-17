import type { Price } from '../types';
import { formatAmount } from '../utils/format-price';

interface ListingPriceProps {
  price: Price | null;
  amountClassName?: string;
}

export function ListingPrice({ price, amountClassName = 'font-semibold' }: ListingPriceProps) {
  if (!price) return <span className="text-sm text-muted">Price on request</span>;

  return (
    <span className="text-sm text-muted">
      <span className={`text-brand ${amountClassName}`}>{formatAmount(price)}</span>
      {price.period && ` / ${price.period}`}
    </span>
  );
}
