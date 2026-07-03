import type { Metadata } from "next";
import { Red_Hat_Text } from "next/font/google";
import SmoothScroll from "@/components/effects/SmoothScroll";
import { ThemeProvider } from "@/components/effects/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

const redHatText = Red_Hat_Text({
	subsets: ["latin"],
	variable: "--font-red-hat-text",
});

export const metadata: Metadata = {
	metadataBase: new URL("http://localhost:3000"),
	title: "Jamie Del Rosario | Portfolio",
	description:
		"A modern developer portfolio built with Next.js, React, TypeScript, Tailwind, GSAP, and Three.js.",
	openGraph: {
		title: "Jamie Del Rosario | Portfolio",
		description:
			"A modern developer portfolio built with Next.js, React, TypeScript, Tailwind, GSAP, and Three.js.",
		type: "website",
	},
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${redHatText.variable} max-w-screen overflow-x-hidden bg-background font-sans text-foreground`}
			>
				<ThemeProvider>
					<SmoothScroll />
					<Navbar />
					{children}
				</ThemeProvider>
			</body>
		</html>
	);
}
