import regularLogo from "@/assets/balance-removebg-preview.png";
import christmasLight from "@/assets/balance-christmas-light.png.asset.json";
import christmasDark from "@/assets/balance-christmas-dark.jpg.asset.json";
import { isChristmasBrand } from "@/lib/seasonalBrand";

export default function BrandLogo({ className, alt = "balance studios", dark = false }: { className?: string; alt?: string; dark?: boolean }) {
  const festive = isChristmasBrand();
  return <img src={festive ? (dark ? christmasDark.url : christmasLight.url) : regularLogo} alt={alt} className={className} />;
}
