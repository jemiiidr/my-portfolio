"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { navItems } from "@/lib/navbar";

export default function Navbar() {
	const { resolvedTheme, setTheme } = useTheme();

	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	const isLight = resolvedTheme === "light";

	function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
		if (!mounted) return;

		const nextTheme = isLight ? "dark" : "light";

		const x = event.clientX;
		const y = event.clientY;

		const endRadius = Math.hypot(
			Math.max(x, window.innerWidth - x),
			Math.max(y, window.innerHeight - y),
		);

		if (!document.startViewTransition) {
			setTheme(nextTheme);
			return;
		}

		const transition = document.startViewTransition(() => {
			flushSync(() => {
				setTheme(nextTheme);
			});
		});

		transition.ready.then(() => {
			document.documentElement.animate(
				{
					clipPath: [
						`circle(0px at ${x}px ${y}px)`,
						`circle(${endRadius}px at ${x}px ${y}px)`,
					],
				},
				{
					duration: 800,
					easing: "cubic-bezier(0.22, 1, 0.36, 1)",
					pseudoElement: "::view-transition-new(root)",
				},
			);
		});
	}

	return (
		<header className="fixed left-0 top-0 z-50 w-full px-7 py-7 md:px-10 md:py-8">
			<nav
				className="flex items-center justify-between"
				aria-label="Main navigation"
			>
				<Link
					href="/"
					aria-label="Go to home page"
					className="grid size-11 place-items-center rounded-full bg-cream text-blk1 transition duration-300 hover:scale-105 md:size-12"
				>
					<span className="-skew-x-12 text-xl font-black tracking-[-0.12em] md:text-2xl">
						JD
					</span>
				</Link>

				<div className="flex items-center gap-7 text-xs font-medium uppercase tracking-[-0.03em] text-muted-cream md:gap-10 md:text-sm">
					{navItems.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className="transition duration-300 hover:text-cream"
						>
							{item.label}
						</Link>
					))}

					<button
						type="button"
						aria-label="Toggle theme"
						onClick={toggleTheme}
						className="grid size-11 place-items-center rounded-full bg-cream text-blk1 transition duration-300 hover:scale-105 md:size-12"
					>
						{mounted ? (
							<span
								className={`grid place-items-center transition-all duration-500 ${
									isLight ? "rotate-0 scale-100" : "rotate-180 scale-90"
								}`}
							>
								{isLight ? (
									<Sun className="size-5" strokeWidth={2.75} />
								) : (
									<Moon className="size-5" strokeWidth={2.75} />
								)}
							</span>
						) : (
							<span className="size-5" />
						)}
					</button>
				</div>
			</nav>
		</header>
	);
}
