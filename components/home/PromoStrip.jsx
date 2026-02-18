const perks = [
  { icon: '🚀', label: 'Free Shipping', desc: 'On orders over $50' },
  { icon: '🔒', label: 'Secure Payment', desc: '100% protected' },
  { icon: '↩️', label: 'Easy Returns', desc: '30-day policy' },
  { icon: '⭐', label: 'Top Rated', desc: '4.8/5 customer score' },
];

export default function PromoStrip() {
  return (
    <div className="border-y border-surface-border bg-surface-card/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-surface-border">
          {perks.map((perk) => (
            <div key={perk.label} className="flex items-center gap-3 p-4 sm:p-5">
              <span className="text-2xl">{perk.icon}</span>
              <div>
                <p className="text-white text-sm font-semibold">{perk.label}</p>
                <p className="text-slate-500 text-xs">{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
