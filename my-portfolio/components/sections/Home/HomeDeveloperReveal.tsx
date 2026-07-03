"use client";

import Image from "next/image";

const titleLetters = [
	{ id: "developer-d", letter: "D" },
	{ id: "developer-e-1", letter: "E" },
	{ id: "developer-v", letter: "V" },
	{ id: "developer-e-2", letter: "E" },
	{ id: "developer-l", letter: "L" },
	{ id: "developer-o", letter: "O" },
	{ id: "developer-p", letter: "P" },
	{ id: "developer-e-3", letter: "E" },
	{ id: "developer-r", letter: "R" },
];

const tags = [
	"Frontend Development",
	"UI / UX Design",
	"Artificial Intelligence",
	"Web Development",
];

export default function HomeDeveloperReveal() {
	return (
		<div className="md:-mt-20 pointer-events-none absolute inset-0 z-20 overflow-hidden text-cream">
			<div className="relative z-20 grid min-h-svh grid-cols-1 items-center justify-items-center gap-3 px-6 py-16 text-center md:min-h-screen md:grid-cols-[1fr_minmax(30rem,34rem)_1fr] md:gap-0 md:px-12 md:py-24 md:text-left lg:px-16">
				<div className="order-2 z-30 -mt-4 max-w-sm md:order-1 md:mt-0 md:-mr-52 md:max-w-none lg:-mr-64">
					<h2 className="overflow-visible whitespace-nowrap text-6xl font-black uppercase leading-none tracking-[-0.08em] sm:text-7xl md:text-8xl lg:text-9xl">
						{titleLetters.map(({ id, letter }) => (
							<span
								key={id}
								className="developer-letter inline-block opacity-0"
							>
								{letter}
							</span>
						))}
					</h2>

					<p className="developer-desc mx-auto mt-4 max-w-xs text-xl font-medium leading-[0.95] text-muted-cream opacity-0 md:mx-0 md:mt-10 md:max-w-sm md:text-2xl lg:text-3xl">
						I bridge the gap between creativity and technology. With experience
						in UI/UX design, front-end development, and AI-driven solutions, I
						build digital products that are{" "}
						<span className="text-logic">
							not only functional but thoughtfully designed
						</span>{" "}
						for the people who use them.
					</p>
				</div>

				<div className="developer-image order-1 z-20 grid size-[min(80vw,24rem)] place-items-center rounded-full opacity-0 perspective-[1000px] md:order-2 md:mt-20 md:size-120 lg:size-136">
					<Image
						src="/jamie.png"
						alt="Jamie Del Rosario"
						width={800}
						height={800}
						priority
						className="size-full rounded-full object-cover"
					/>
				</div>

				<div className="order-3 z-40 mt-2 flex flex-col items-center gap-3 md:col-span-3 md:mt-8 md:flex-row md:justify-center md:gap-4 lg:col-span-1 lg:mt-0 lg:-ml-16 lg:flex-col lg:items-start lg:gap-7">
					{tags.map((tag) => (
						<div
							key={tag}
							className="developer-tag rounded-full border border-logic bg-blk1 px-5 py-2 text-lg font-black uppercase leading-none tracking-[0.08em] text-logic opacity-0 md:rotate-0 md:px-7 md:py-3 md:text-base lg:text-lg"
						>
							{tag}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
