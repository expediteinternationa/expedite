type Brand = { name: string; focus: string };

export default function BrandMarquee({ brands }: { brands: Brand[] }) {
  return (
    <div className="brand-marquee" role="region" aria-label="Brands we've built">
      <div className="brand-marquee-track">
        <div className="brand-marquee-group" role="list">
          {brands.map((brand) => (
            <div className="brand-marquee-item" role="listitem" key={brand.name}>
              <strong>{brand.name}</strong>
              <span>{brand.focus}</span>
            </div>
          ))}
        </div>
        <div className="brand-marquee-group brand-marquee-clone" aria-hidden="true">
          {brands.map((brand) => (
            <div className="brand-marquee-item" key={brand.name}>
              <strong>{brand.name}</strong>
              <span>{brand.focus}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
