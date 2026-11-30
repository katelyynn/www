import "~/styles/globals.css";
import "~/styles/lucida/stylesheet.css";
import "famfamfam-silk/dist/sprite/famfamfam-silk.min.css";

import { type Metadata } from "next";

import { TRPCReactProvider } from "~/trpc/react";
import { KathyNav } from "~/app/_components/nav/nav";
import { KathyFooter } from "~/app/_components/footer/footer";

import NextTopLoader from "nextjs-toploader";

import Link from "next/link";
import { KathyCard } from "./_components/card/card";
import { KathyAvatar } from "./_components/avatar/avatar";
import Timer from "./_components/time/time";
import { Name } from "./_components/name/name";
import { KathyQuote } from "./_components/quote/quote";

import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
	title: "yuzu.pet",
	description: "teeheee",
	icons: [{ rel: "icon", url: "/favi.webp" }],
	authors: [{ name: "katelyn", url: "https://yuzu.pet" }],
	openGraph: {
		title: "yuzu.pet",
		siteName: "yuzu.pet",
		type: "website",
	},
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body>
				<ThemeProvider>
					<TRPCReactProvider>
						<NextTopLoader />
						<div className="layout">
							<h1 className="logo">yuzu.pet</h1>
							<img className="yuzu" src="/yuzu.webp" alt="yuzu" />
							<main>
								<KathyNav />
								<div className="content">
									{children}
								</div>
							</main>
						</div>
						<footer>
							developed by yuzu 2026,{' '}
							<a
								href="https://github.com/katelyynn/www"
								target="_blank"
							>
								source codeeee O.O
							</a>
						</footer>
					</TRPCReactProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
