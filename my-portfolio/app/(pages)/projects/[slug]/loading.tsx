function Skeleton({ className }: { className: string }) {
	return <div className={`animate-pulse rounded bg-cream/10 ${className}`} />;
}

export default function ProjectDetailLoading() {
	return (
		<main className="min-h-screen bg-blk2 text-cream">
			<section className="px-6 pt-28 md:px-12">
				<div className="mx-auto max-w-6xl">
					<Skeleton className="h-[55vh] w-full" />
				</div>
			</section>

			<section className="px-6 py-14 md:px-12">
				<div className="mx-auto max-w-5xl">
					<div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
						<div className="w-full">
							<Skeleton className="h-4 w-28" />
							<Skeleton className="mt-4 h-12 w-full max-w-2xl" />
						</div>

						<Skeleton className="h-12 w-36 rounded-full" />
					</div>

					<Skeleton className="mt-8 h-4 w-full max-w-3xl" />
					<Skeleton className="mt-3 h-4 w-full max-w-2xl" />
					<Skeleton className="mt-3 h-4 w-full max-w-xl" />

					<div className="mt-6 flex flex-wrap gap-2">
						<Skeleton className="h-7 w-20" />
						<Skeleton className="h-7 w-24" />
						<Skeleton className="h-7 w-16" />
					</div>
				</div>
			</section>
		</main>
	);
}
