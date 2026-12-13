import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import RegisterSW from "@/components/RegisterSW";
import { EnquiryProvider } from "@/components/EnquiryProvider";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <EnquiryProvider>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppFab />
      <RegisterSW />
    </EnquiryProvider>
  );
}
