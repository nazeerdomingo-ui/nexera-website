import { outsourcingTiers } from "@/lib/prices";

/* Monthly and setup fee by company size */
export default function OutsourcingTable() {
  return (
    <div className="card overflow-hidden mb-6">
      <div className="grid grid-cols-3 gap-3 items-center bg-ocean text-white px-4 sm:px-7 py-4 text-sm sm:text-base font-semibold">
        <span>Company size</span><span className="text-right">Monthly fee</span><span className="text-right">Setup fee</span>
      </div>
      {outsourcingTiers.map((tier, i) => (
        <div key={tier.employees} className={`grid grid-cols-3 gap-3 items-center px-4 sm:px-7 py-4 ${i > 0 ? "border-t border-line" : ""}`}>
          <span className="text-ink text-[15px] sm:text-base">{tier.employees}</span>
          <div className="text-right">
            <span className="font-display font-bold text-ink text-lg whitespace-nowrap">{tier.price}</span>
            <span className="block sm:inline text-sm sm:ml-2">{tier.note}</span>
          </div>
          <div className="text-right font-display font-bold text-ink text-lg whitespace-nowrap">{tier.setupFee}</div>
        </div>
      ))}
    </div>
  );
}
