import { MousePointerClick } from "lucide-react";
import { ProductPreview } from "./ProductPreview";

export function ProductDemo() {
  return (
    <figure id="product" className="product-demo">
      <ProductPreview />
      <figcaption>
        <MousePointerClick size={15} />
        <span>Interactive demo</span>
        <span>Fictional meeting · No microphone access</span>
      </figcaption>
    </figure>
  );
}
