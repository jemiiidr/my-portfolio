"use client";

import { motion, useScroll, useTransform, type Variants } from "motion/react";
import Image from "next/image";
import CertificationCard from "@/components/sections/About/CertificationCard";
import { certifications } from "@/lib/certifications";

const reveal: Variants = {
	hidden: {
		opacity: 0,
		y: 36,
		filter: "blur(8px)",
	},
	visible: {
		opacity: 1,
		y: 0,
		filter: "blur(0px)",
		transition: {
			duration: 0.75,
			ease: [0.22, 1, 0.36, 1],
		},
	},
};

const stagger: Variants = {
	hidden: {},
	visible: {
		transition: {
			staggerChildren: 0.12,
		},
	},
};

const backgroundItems = [
	{
		year: "2023",
		title: "Mapua University",
		meta: "Bachelor of Science Major in Computer Science Student",
		role: "Dean’s Lister",
		description:
			"She was also a member of Google Developer Student Clubs and presented at ICAUC 2026 and CSPA 2026, both IEEE international conventions for AI research.",
	},
	{
		year: "2026",
		title: "J.A.C. Research and Development for IT",
		meta: "Freelance  |  Feb - Mar 2026",
		role: "UI / UX Designer / Frontend Developer",
		description:
			"Designed wireframes, mockups, and user interface layouts for a responsive dance studio booking website, focusing on accessibility and user-friendly design. Developed the front end using Angular and TypeScript, transforming design concepts into responsive and functional web pages.",
	},
	{
		year: "2026",
		title: "Stratpoint Technologies",
		meta: "Internship  |  Feb - Mar 2026",
		role: "Software Engineer Intern",
		description:
			"Built and maintained web applications, including a personal portfolio, blog platform, and Kanban board, using Next.js, React, TypeScript, Tailwind CSS, Neon, Clerk, and Vercel. Developed new features, resolved bugs, and optimized application performance while improving usability and the overall user experience.",
	},
];

export default function AboutPage() {
	const { scrollYProgress } = useScroll();

	const heroY = useTransform(scrollYProgress, [0, 0.35], [0, -140]);
	const imageY = useTransform(scrollYProgress, [0, 0.35], [0, 90]);
	const darkBgY = useTransform(scrollYProgress, [0, 0.35], [120, 0]);

	return (
		<main className="overflow-hidden bg-blk2 text-cream">
			<section className="relative min-h-screen overflow-hidden bg-blk1 px-6 py-24 md:px-10">
				<motion.div
					style={{ y: heroY }}
					className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,var(--cream)_1px,transparent_1px)] bg-size-[1rem_1rem] opacity-10"
				/>

				<motion.div
					style={{ y: darkBgY }}
					className="absolute bottom-0 left-0 right-0 h-1/3 bg-blk2"
				/>

				<div className="relative z-10 mx-auto grid min-h-100dvh max-w-7xl items-center gap-12 md:grid-cols-[1fr_auto_1fr]">
					<motion.div
						variants={stagger}
						initial="hidden"
						animate="visible"
						className="text-center md:text-left"
					>
						{["CREATE.", "THINK.", "THRIVE."].map((word) => (
							<motion.h1
								key={word}
								variants={reveal}
								className="text-5xl font-black uppercase leading-[0.85] tracking-[-0.08em] text-cream sm:text-6xl md:text-7xl lg:text-8xl"
							>
								{word}
							</motion.h1>
						))}
					</motion.div>

					<motion.div
						style={{ y: imageY }}
						initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
						animate={{ opacity: 1, scale: 1, rotate: 0 }}
						transition={{
							duration: 1,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="mx-auto grid size-[min(72vw,22rem)] place-items-center rounded-full bg-logic md:size-[24rem] lg:size-[28rem]"
					>
						<Image
							src="/jamie.png"
							alt="Jamie Del Rosario"
							width={800}
							height={800}
							priority
							className="size-full rounded-full object-cover"
						/>
					</motion.div>

					<motion.p
						variants={reveal}
						initial="hidden"
						animate="visible"
						className="mx-auto max-w-xs text-center text-sm font-bold leading-tight text-muted-cream md:mx-0 md:text-right"
					>
						I&apos;m a Computer Science student based in Makati City,
						Philippines, with a passion for technology, creativity, and
						continuous learning. I enjoy building modern web applications,
						exploring software development, and turning ideas into{" "}
						<span className="text-logic">
							functional, user-friendly solutions.
						</span>
					</motion.p>
				</div>
			</section>

			<section className="relative bg-blk2 px-6 py-24 md:px-10">
				<div className="mx-auto max-w-5xl">
					<motion.p
						variants={reveal}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.35 }}
						className="mb-8 text-xs font-medium uppercase tracking-[0.45em] text-muted-cream"
					>
						About Me
					</motion.p>

					<motion.div
						variants={stagger}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.25 }}
						className="space-y-7 text-xl font-black leading-tight text-cream md:text-2xl"
					>
						<motion.p variants={reveal}>
							Beyond coding, I love creating digital content, discovering new
							places through travel, and finding inspiration in everyday
							experiences. I believe that technology is most impactful when it
							solves <span className="text-logic">real-world problems</span> and
							creates meaningful experiences for people.
						</motion.p>

						<motion.p variants={reveal}>
							I&apos;m <span className="text-logic">always eager to learn</span>{" "}
							new technologies, collaborate on exciting projects, and challenge
							myself to grow as a developer.
						</motion.p>

						<motion.p variants={reveal}>
							I&apos;m currently{" "}
							<span className="text-logic">seeking opportunities</span> to
							expand my skills, contribute to innovative projects, and connect
							with fellow developers and creators.
						</motion.p>
					</motion.div>
				</div>
			</section>

			<section className="bg-blk2 px-6 pb-24 md:px-10">
				<div className="mx-auto max-w-5xl">
					<motion.p
						variants={reveal}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.35 }}
						className="mb-10 text-xs font-medium uppercase tracking-[0.45em] text-muted-cream"
					>
						Background
					</motion.p>

					<motion.div
						variants={stagger}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						className="relative space-y-16 pl-24 md:pl-28"
					>
						<div className="absolute left-8 top-0 h-full w-px bg-muted-cream/35 md:left-8" />

						{backgroundItems.map((item) => (
							<motion.div
								key={`${item.year}-${item.title}`}
								variants={reveal}
								className="relative"
							>
								<div className="absolute -left-24 top-0 grid size-16 place-items-center border border-logic bg-blk2 text-sm font-medium text-cream md:-left-28">
									{item.year}
								</div>

								<div>
									<h3 className="text-xl font-black leading-tight text-cream md:text-2xl">
										{item.title}
									</h3>

									<p className="mt-1 text-lg font-medium leading-tight text-muted-cream md:text-xl">
										{item.meta}
									</p>

									<div className="mt-5 md:pl-7">
										<h4 className="text-lg font-black leading-tight text-cream md:text-xl">
											{item.role}
										</h4>

										<p className="mt-2 max-w-3xl text-base font-medium leading-relaxed text-muted-cream">
											{item.description}
										</p>
									</div>
								</div>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			<section className="bg-blk2 px-6 pb-32 md:px-10">
				<div className="mx-auto max-w-5xl">
					<motion.p
						variants={reveal}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.35 }}
						className="mb-8 text-xs font-medium uppercase tracking-[0.45em] text-muted-cream"
					>
						Certificates / Certifications
					</motion.p>

					<motion.div
						variants={stagger}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
					>
						{certifications.map((certification) => (
							<motion.div
								key={`${certification.title}-${certification.year}`}
								variants={reveal}
							>
								<CertificationCard certification={certification} />
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>
		</main>
	);
}
