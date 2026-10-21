import { SiteShell } from "@/components/common/site-shell";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return <SiteShell>{children}</SiteShell>;
}
