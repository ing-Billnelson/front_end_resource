import { MarketingNavbar } from "@/components/landing/marketing-navbar";
import { MarketingFooter } from "@/components/landing/marketing-footer";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <MarketingNavbar />
            <main className="min-h-screen">{children}</main>
            <MarketingFooter />
        </>
    );
}
