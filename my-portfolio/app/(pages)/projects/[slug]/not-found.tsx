import Link from "next/link";

export default function NotFound() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-blk2 px-6 text-center text-cream">
			<section className="max-w-xl">
				<p className="mb-4 text-sm font-black uppercase tracking-[0.4em] text-logic">
					Project not found
				</p>

				<h1 className="text-5xl font-black uppercase leading-none tracking-[-0.06em] md:text-7xl">
					OOPS! THAT WASN'T RIGHT...
				</h1>

				<p className="mx-auto mt-6 max-w-md text-sm font-bold leading-7 text-muted-cream">
					This project does not exist, may have been removed, or the link may be
					incorrect.
				</p>

				<Link
					href="/projects"
					className="mt-8 inline-flex rounded-full bg-logic px-8 py-4 text-sm font-black uppercase tracking-widest text-blk1 transition hover:scale-105 hover:bg-heart"
				>
					View Projects
				</Link>
			</section>
		</main>
	);
}
