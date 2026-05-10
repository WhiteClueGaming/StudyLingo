import "./globals.css";
import ParticleBackground from "@/components/ParticleBackground";

export const metadata = {
  title: "StudyLingo",
  description: "Learn different languages with an AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/*<ParticleBackground />*/}
        {children}
      </body>
    </html>
  );
}
