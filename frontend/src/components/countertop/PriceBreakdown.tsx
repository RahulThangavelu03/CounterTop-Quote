
import type { PriceBreakdownProps } from "./types";

function PriceBreakdown({
  materialCost,
  edgeCost,
  cornerCost,
  sinkCost,
  totalPrice
}: PriceBreakdownProps) {
  return (
    <div className="price-breakdown">
      <h3>Estimated Price</h3>

      <div className="price-row">
        <span>Material</span>
        <span>${materialCost.toFixed(2)}</span>
      </div>

      <div className="price-row">
        <span>Edge Profile</span>
        <span>${edgeCost.toFixed(2)}</span>
      </div>

      <div className="price-row">
        <span>Corner Finish</span>
        <span>${cornerCost.toFixed(2)}</span>
      </div>

      <div className="price-row">
        <span>Sink</span>
        <span>${sinkCost.toFixed(2)}</span>
      </div>

      <div className="price-total">
        <span>Total Estimate</span>
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>

      <p className="price-note">
        Pricing is based on the selected configuration.
      </p>
    </div>
  );
}

export default PriceBreakdown;
