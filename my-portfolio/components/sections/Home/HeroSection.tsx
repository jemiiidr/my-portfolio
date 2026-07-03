"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
	motion,
	useMotionTemplate,
	useMotionValue,
	useSpring,
	type Variants,
} from "motion/react";
import type { PointerEvent } from "react";
import { useEffect, useRef, useState } from "react";
import HomeDeveloperReveal from "./HomeDeveloperReveal";

gsap.registerPlugin(ScrollTrigger);

const typewriterWords = ["CREATE.", "THINK.", "THRIVE."] as const;

const titleLineVariants: Variants = {
	hidden: {
		opacity: 0,
		y: 32,
		scaleY: 0.96,
		filter: "blur(7px)",
	},
	visible: (index: number) => ({
		opacity: 1,
		y: 0,
		scaleY: 1,
		filter: "blur(0px)",
		transition: {
			duration: 0.85,
			delay: 0.16 + index * 0.12,
			ease: [0.22, 1, 0.36, 1],
		},
	}),
};

function HeroTitleContent({ variant }: { variant: "base" | "highlight" }) {
	const isBase = variant === "base";

	const lines = [
		{ id: "designing", content: "Designing" },
		{
			id: "with-heart",
			content: (
				<>
					With{" "}
					<span className={isBase ? "text-heart" : "text-cream"}>Heart.</span>
				</>
			),
		},
		{ id: "building", content: "Building" },
		{
			id: "with-logic",
			content: (
				<>
					With{" "}
					<span className={isBase ? "text-logic" : "text-cream"}>Logic.</span>
				</>
			),
		},
	];

	return (
		<>
			{lines.map((line, index) =>
				isBase ? (
					<motion.span
						key={line.id}
						custom={index}
						variants={titleLineVariants}
						className="block"
					>
						{line.content}
					</motion.span>
				) : (
					<span key={line.id} className="block">
						{line.content}
					</span>
				),
			)}
		</>
	);
}

export default function HeroSection() {
	const sectionRef = useRef<HTMLElement>(null);
	const heroContentRef = useRef<HTMLDivElement>(null);

	const cursorX = useMotionValue(0);
	const cursorY = useMotionValue(0);
	const gridX = useMotionValue(0);
	const gridY = useMotionValue(0);
	const titleX = useMotionValue(0);
	const titleY = useMotionValue(0);
	const cursorRadius = useMotionValue(51.2);
	const titleRadius = useMotionValue(0);

	const smoothCursorX = useSpring(cursorX, { stiffness: 420, damping: 45 });
	const smoothCursorY = useSpring(cursorY, { stiffness: 420, damping: 45 });
	const smoothGridX = useSpring(gridX, { stiffness: 180, damping: 30 });
	const smoothGridY = useSpring(gridY, { stiffness: 180, damping: 30 });
	const smoothTitleX = useSpring(titleX, { stiffness: 420, damping: 45 });
	const smoothTitleY = useSpring(titleY, { stiffness: 420, damping: 45 });

	const smoothCursorRadius = useSpring(cursorRadius, {
		stiffness: 280,
		damping: 32,
	});

	const smoothTitleRadius = useSpring(titleRadius, {
		stiffness: 280,
		damping: 32,
	});

	const [displayedWord, setDisplayedWord] = useState("");
	const [wordIndex, setWordIndex] = useState(0);
	const [isDeleting, setIsDeleting] = useState(false);
	const [showIntroTooltip, setShowIntroTooltip] = useState(true);

	const dottedMask = useMotionTemplate`radial-gradient(circle ${smoothCursorRadius}px at ${smoothCursorX}px ${smoothCursorY}px, black 0%, black 98%, transparent 100%)`;

	const titleMask = useMotionTemplate`radial-gradient(circle ${smoothTitleRadius}px at ${smoothTitleX}px ${smoothTitleY}px, black 0%, black 98%, transparent 100%)`;

	useGSAP(
		() => {
			if (!sectionRef.current || !heroContentRef.current) return;

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: sectionRef.current,
					start: "top top",
					end: "+=320%",
					scrub: 1,
					pin: true,
					anticipatePin: 1,
					invalidateOnRefresh: true,
				},
			});

			tl.to(heroContentRef.current, {
				scale: 1.15,
				opacity: 0,
				filter: "blur(10px)",
				duration: 0.8,
				ease: "power2.inOut",
			})
				.fromTo(
					".developer-image",
					{
						y: "120vh",
						rotateY: -540,
						scale: 0.65,
						opacity: 0,
					},
					{
						y: 0,
						rotateY: 0,
						scale: 1,
						opacity: 1,
						duration: 1.35,
						ease: "power3.out",
					},
					"-=0.35",
				)
				.fromTo(
					".developer-letter",
					{
						yPercent: 120,
						opacity: 0,
					},
					{
						yPercent: 0,
						opacity: 1,
						stagger: 0.045,
						duration: 0.7,
						ease: "power3.out",
					},
					"-=0.45",
				)
				.fromTo(
					".developer-desc",
					{
						x: -32,
						opacity: 0,
						filter: "blur(8px)",
					},
					{
						x: 0,
						opacity: 1,
						filter: "blur(0px)",
						duration: 0.75,
						ease: "power3.out",
					},
					"-=0.25",
				)
				.fromTo(
					".developer-tag",
					{
						x: 48,
						rotate: -8,
						opacity: 0,
						filter: "blur(6px)",
					},
					{
						x: 0,
						rotate: 0,
						opacity: 1,
						filter: "blur(0px)",
						stagger: 0.12,
						duration: 0.7,
						ease: "back.out(1.6)",
					},
					"-=0.45",
				);
		},
		{ scope: sectionRef },
	);

	useEffect(() => {
		const tooltipTimeout = window.setTimeout(() => {
			setShowIntroTooltip(false);
		}, 2600);

		return () => window.clearTimeout(tooltipTimeout);
	}, []);

	useEffect(() => {
		const currentWord = typewriterWords[wordIndex] ?? typewriterWords[0];

		if (!isDeleting && displayedWord === currentWord) {
			const pauseTimeout = window.setTimeout(() => {
				setIsDeleting(true);
			}, 900);

			return () => window.clearTimeout(pauseTimeout);
		}

		if (isDeleting && displayedWord === "") {
			const nextWordTimeout = window.setTimeout(() => {
				setIsDeleting(false);
				setWordIndex((currentIndex) => {
					return (currentIndex + 1) % typewriterWords.length;
				});
			}, 250);

			return () => window.clearTimeout(nextWordTimeout);
		}

		const typingTimeout = window.setTimeout(
			() => {
				const nextLength = displayedWord.length + (isDeleting ? -1 : 1);
				setDisplayedWord(currentWord.slice(0, nextLength));
			},
			isDeleting ? 45 : 90,
		);

		return () => window.clearTimeout(typingTimeout);
	}, [displayedWord, isDeleting, wordIndex]);

	function handlePointerMove(event: PointerEvent<HTMLElement>) {
		const section = event.currentTarget;
		const sectionRect = section.getBoundingClientRect();

		const nextCursorX = event.clientX - sectionRect.left;
		const nextCursorY = event.clientY - sectionRect.top;

		cursorX.set(nextCursorX);
		cursorY.set(nextCursorY);
		gridX.set((nextCursorX - sectionRect.width / 2) / 42);
		gridY.set((nextCursorY - sectionRect.height / 2) / 42);

		const titleElement = section.querySelector("[data-hero-title]");

		if (!(titleElement instanceof HTMLElement)) return;

		const titleRect = titleElement.getBoundingClientRect();

		titleX.set(event.clientX - titleRect.left);
		titleY.set(event.clientY - titleRect.top);
	}

	function handleTitlePointerEnter() {
		cursorRadius.set(128);
		titleRadius.set(128);
	}

	function handleTitlePointerLeave() {
		cursorRadius.set(51.2);
		titleRadius.set(0);
	}

	return (
		<section
			ref={sectionRef}
			className="relative h-svh w-full overflow-hidden bg-blk1 text-cream"
			onPointerMove={handlePointerMove}
		>
			<motion.div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 opacity-75"
				style={{
					backgroundImage:
						"linear-gradient(color-mix(in srgb, var(--cream) 4%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--cream) 4%, transparent) 1px, transparent 1px)",
					backgroundSize: "1.4rem 1.4rem",
					backgroundPositionX: smoothGridX,
					backgroundPositionY: smoothGridY,
				}}
			/>

			<motion.div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle,var(--cream)_1px,transparent_1px)] bg-size-[1rem_1rem] md:block"
				initial={{ opacity: 0 }}
				animate={{ opacity: 0.22 }}
				transition={{ duration: 0.16 }}
				style={{
					WebkitMaskImage: dottedMask,
					maskImage: dottedMask,
				}}
			/>

			<motion.div
				aria-hidden="true"
				className="pointer-events-none absolute left-0 top-0 z-30 hidden rounded-full border border-logic bg-blk1 px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-logic md:block"
				initial={{ opacity: 1 }}
				animate={{ opacity: showIntroTooltip ? 1 : 0 }}
				transition={{ duration: 1 }}
				style={{
					x: smoothCursorX,
					y: smoothCursorY,
					translateX: "0.9rem",
					translateY: "0.9rem",
					rotate: -2,
				}}
			>
				<motion.span
					className="inline-block overflow-hidden whitespace-nowrap border-r-2 border-logic"
					initial={{ width: 0 }}
					animate={{ width: "13ch" }}
					transition={{ duration: 0.9, ease: "linear" }}
				>
					Hello there!
				</motion.span>
			</motion.div>

			<div
				ref={heroContentRef}
				className="relative z-10 grid h-full w-full place-items-center px-5 py-12 text-center sm:px-6 sm:py-16 md:py-20"
			>
				<div className="mx-auto w-full max-w-6xl">
					<motion.p
						className="mb-6 text-xs font-medium uppercase tracking-[0.32em] text-muted-cream sm:mb-7 sm:text-sm md:mb-8 md:text-xl md:tracking-[0.42em]"
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, ease: "easeOut" }}
					>
						Jamie Del Rosario
					</motion.p>

					<div
						data-hero-title
						className="relative"
						onPointerEnter={handleTitlePointerEnter}
						onPointerLeave={handleTitlePointerLeave}
					>
						<div className="text-[clamp(3.2rem,17vw,9.25rem)] font-black uppercase leading-[0.9] tracking-[-0.07em] sm:text-[clamp(4.5rem,12vw,9.25rem)] md:leading-[0.87] md:tracking-[-0.075em]">
							<HeroTitleContent variant="base" />
						</div>

						<motion.div
							aria-hidden="true"
							className="pointer-events-none absolute inset-0 text-[clamp(3.2rem,17vw,9.25rem)] font-black uppercase leading-[0.9] tracking-[-0.07em] text-logic sm:text-[clamp(4.5rem,12vw,9.25rem)] md:leading-[0.87] md:tracking-[-0.075em]"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.12 }}
							style={{
								WebkitMaskImage: titleMask,
								maskImage: titleMask,
							}}
						>
							<HeroTitleContent variant="highlight" />
						</motion.div>
					</div>

					<motion.p
						className="mt-7 text-xs font-medium uppercase tracking-[0.32em] text-muted-cream sm:mt-8 sm:text-sm md:mt-10 md:text-xl md:tracking-[0.42em]"
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.82, ease: "easeOut" }}
					>
						<span>{displayedWord}</span>

						<motion.span
							className="ml-[0.2em] inline-block h-[1em] w-[0.08em] translate-y-[0.15em] bg-logic"
							animate={{ opacity: [1, 1, 0, 0, 1] }}
							transition={{
								duration: 0.8,
								repeat: Number.POSITIVE_INFINITY,
								ease: "linear",
							}}
						/>
					</motion.p>
				</div>
			</div>

			<HomeDeveloperReveal />
		</section>
	);
}
