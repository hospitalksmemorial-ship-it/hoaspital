import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EmergencyDock from "@/components/EmergencyDock";

export const metadata = {
  title: {
    default: "K.S. Memorial Hospital | AYUSH Hospital Raebareli",
    template: "%s | K.S. Memorial Hospital",
  },
  description:
    "K.S. Memorial Hospital for Health and Rehab Science (AYUSH), Raebareli - healthcare, Ayurveda, physiotherapy, rehabilitation, speech and hearing services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <EmergencyDock />
      </body>
    </html>
  );
}
