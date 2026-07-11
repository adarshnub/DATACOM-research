import Link from "next/link";
import { DatacomFooterPhysics } from "@/components/DatacomFooterPhysics";
import { navigation, productCategories } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-physics-shell">
        <DatacomFooterPhysics />
      </div>
      <div className="container footer-grid">
        <div>
          <h2>Datacom</h2>
          <p>
            Structured cabling, fiber optic, cabinet, power, and data center infrastructure for
            connected enterprise projects.
          </p>
        </div>
        <div>
          <h3>Products</h3>
          <ul>
            {productCategories.slice(0, 5).map((category) => (
              <li key={category.slug}>
                <Link href={category.href}>{category.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            {navigation.filter((item) => item.label !== "Products").map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li>Dubai, United Arab Emirates</li>
            <li>Riyadh, Saudi Arabia</li>
            <li>
              <a href="tel:+97142858448">+971 4285 8448</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">Copyright Datacom. Rebuild prototype for public marketing and catalog use.</div>
      </div>
    </footer>
  );
}
