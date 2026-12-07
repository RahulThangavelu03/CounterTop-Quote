type PriceBreakdownProps = {
  materialCost: number;
  edgeCost: number;
  cornerCost: number;
  sinkCost: number;
  totalPrice: number;
};

function PriceBreakdown({ materialCost, edgeCost, cornerCost, sinkCost, totalPrice }: PriceBreakdownProps) {
  return (
    <div>
      <h3>Price Breakdown</h3>
      <p>Material Cost: ${materialCost.toFixed(2)}</p>
      <p>Edge Cost: ${edgeCost.toFixed(2)}</p>
      <p>Corner Cost: ${cornerCost.toFixed(2)}</p>
      <p>Sink Cost: ${sinkCost.toFixed(2)}</p>
      <p>Total Price:${totalPrice.toFixed(2)} </p>
    </div>
  );
}   

export default PriceBreakdown;