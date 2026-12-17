import { useEffect } from "react";
import { applySEO } from "../content/metadata";

export default function SEO({ page }) {
  useEffect(() => applySEO(document, page), [page]);
  return null;
}
