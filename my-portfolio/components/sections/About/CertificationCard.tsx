"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { Certification } from "@/types/certifications";

type CertificationCardProps = {
	certification: Certification;
};

export default function CertificationCard({
	certification,
}: CertificationCardProps) {
	const content = (
		<motion.div
			whileHover={{
				y: -8,
				scale: 1.03,
			}}
			transition={{
				duration: 0.35,
				ease: [0.22, 1, 0.36, 1],
			}}
			className="group relative flex h-full min-h-36 items-center justify-center overflow-hidden border border-card-border bg-card px-6 py-7 text-center"
		>
			<div className="absolute inset-0 origin-left scale-x-0 bg-logic transition-transform duration-500 group-hover:scale-x-100" />

			<div className="relative z-10">
				<h3 className="text-base font-black leading-tight text-cream transition duration-300 group-hover:text-blk1">
					{certification.title}
				</h3>

				<p className="mt-2 text-xs font-bold uppercase tracking-[0.25em] text-muted-cream transition duration-300 group-hover:text-blk1/70">
					{certification.year}
				</p>
			</div>
		</motion.div>
	);

	if (certification.link) {
		return (
			<Link
				href={certification.link}
				target="_blank"
				rel="noreferrer"
				className="block h-full"
			>
				{content}
			</Link>
		);
	}

	return content;
}
