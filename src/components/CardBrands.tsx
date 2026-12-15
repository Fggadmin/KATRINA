/** Accepted card brand marks for merchant-scheme compliance (footer / checkout). */
export function CardBrands() {
  return (
    <ul className="card-brands" aria-label="Accepted payment cards">
      <li>
        <span className="card-brand card-brand--visa" aria-label="Visa">
          Visa
        </span>
      </li>
      <li>
        <span className="card-brand card-brand--mc" aria-label="Mastercard">
          Mastercard
        </span>
      </li>
      <li>
        <span className="card-brand card-brand--amex" aria-label="American Express">
          Amex
        </span>
      </li>
      <li>
        <span className="card-brand card-brand--discover" aria-label="Discover">
          Discover
        </span>
      </li>
    </ul>
  )
}
