import type { ReactNode } from "react";
import { PortfolioDocument, portfolioMetadata } from "../document";

export const metadata = portfolioMetadata("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <PortfolioDocument locale="en">{children}</PortfolioDocument>;
}
