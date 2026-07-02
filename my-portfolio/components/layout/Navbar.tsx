"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { navItems } from "@/lib/navbar";

export default function Navbar() {
	const { resolvedTheme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	const isLight = resolvedTheme === "light";
	const ThemeIcon = isLight ? Sun : Moon;
	const MenuIcon = isMenuOpen ? X : Menu;

	function closeMenu() {
		setIsMenuOpen(false);
	}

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
					onClick={closeMenu}
					className="grid size-11 place-items-center rounded-full bg-cream text-blk1 transition duration-300 hover:scale-105 md:size-12"
				>
					<span className="-skew-x-12 text-xl font-black tracking-[-0.12em] md:text-2xl">
						JD
					</span>
				</Link>

				<div className="hidden items-center gap-7 text-xs font-medium uppercase tracking-[-0.03em] text-muted-cream md:flex md:gap-10 md:text-sm">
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
						className="grid size-12 place-items-center rounded-full bg-cream text-blk1 transition duration-300 hover:scale-105"
					>
						{mounted ? (
							<ThemeIcon
								className={`size-5 transition-all duration-500 ${
									isLight ? "rotate-0 scale-100" : "rotate-180 scale-90"
								}`}
								strokeWidth={2.75}
							/>
						) : (
							<span className="size-5" />
						)}
					</button>
				</div>

				<button
					type="button"
					aria-label="Toggle mobile menu"
					aria-expanded={isMenuOpen}
					onClick={() => setIsMenuOpen((current) => !current)}
					className="grid size-11 place-items-center rounded-full bg-cream text-blk1 transition duration-300 hover:scale-105 md:hidden"
				>
					<MenuIcon
						className={`size-5 transition-all duration-500 ${
							isMenuOpen ? "rotate-180 scale-90" : "rotate-0 scale-100"
						}`}
						strokeWidth={2.75}
					/>
				</button>
			</nav>

			<div
				className={`md:hidden ${
					isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
				}`}
			>
				<button
					type="button"
					aria-label="Close mobile menu"
					tabIndex={isMenuOpen ? 0 : -1}
					onClick={closeMenu}
					className={`fixed inset-0 -z-10 cursor-default bg-blk1/80 backdrop-blur-md transition-opacity duration-500 ${
						isMenuOpen ? "opacity-100" : "opacity-0"
					}`}
				/>

				<div
					className={`absolute right-7 top-24 w-[min(18rem,calc(100vw-3.5rem))] origin-top-right rounded-[2rem] border border-card-border bg-card p-4 text-cream shadow-2xl transition-all duration-500 ${
						isMenuOpen
							? "translate-y-0 scale-100 opacity-100"
							: "-translate-y-4 scale-75 opacity-0"
					}`}
				>
					<div className="flex flex-col gap-2">
						{navItems.map((item, index) => (
							<Link
								key={item.href}
								href={item.href}
								onClick={closeMenu}
								className={`rounded-full px-5 py-4 text-sm font-black uppercase tracking-[0.18em] text-muted-cream transition duration-300 hover:bg-cream hover:text-blk1 ${
									isMenuOpen
										? "translate-x-0 opacity-100"
										: "translate-x-6 opacity-0"
								}`}
								style={{
									transitionDelay: isMenuOpen ? `${index * 75 + 120}ms` : "0ms",
								}}
							>
								{item.label}
							</Link>
						))}

						<button
							type="button"
							aria-label="Toggle theme"
							onClick={toggleTheme}
							className="mt-2 flex items-center justify-between rounded-full bg-cream px-5 py-4 text-sm font-black uppercase tracking-[0.18em] text-blk1 transition duration-300 hover:scale-[1.02]"
						>
							<span>{isLight ? "Dark mode" : "Light mode"}</span>

							{mounted ? (
								<ThemeIcon
									className={`size-5 transition-all duration-500 ${
										isLight ? "rotate-0 scale-100" : "rotate-180 scale-90"
									}`}
									strokeWidth={2.75}
								/>
							) : (
								<span className="size-5" />
							)}
						</button>
					</div>
				</div>
			</div>
		</header>
	);
}
