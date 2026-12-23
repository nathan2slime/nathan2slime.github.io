import type { ReactNode } from "react";
import { PortfolioDocument, portfolioMetadata } from "../document";

export const metadata = portfolioMetadata("pt");

export default function Layout({ children }: { children: ReactNode }) {
  return <PortfolioDocument locale="pt">{children}</PortfolioDocument>;
}
