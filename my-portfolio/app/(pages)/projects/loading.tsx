function Skeleton({ className }: { className: string }) {
	return <div className={`animate-pulse rounded bg-cream/10 ${className}`} />;
}

const projectSkeletons = [
	"featured-project-card",
	"second-project-card",
	"third-project-card",
	"fourth-project-card",
];

export default function ProjectsLoading() {
	return (
		<main className="min-h-screen bg-blk2 px-6 py-28 text-cream md:px-12">
			<section className="mx-auto max-w-7xl">
				<div className="grid min-h-[35vh] place-items-center text-center">
					<div>
						<Skeleton className="mx-auto h-14 w-72 md:h-20 md:w-96" />
						<Skeleton className="mx-auto mt-5 h-5 w-64" />
					</div>
				</div>

				<div className="mt-10 grid gap-4 md:grid-cols-[1fr_1fr_auto]">
					<Skeleton className="h-12 w-full rounded-full" />
					<Skeleton className="h-12 w-full rounded-full" />
					<Skeleton className="h-12 w-32 rounded-full" />
				</div>

				<div className="mt-12 grid gap-8 md:grid-cols-2">
					{projectSkeletons.map((skeletonId) => (
						<Skeleton key={skeletonId} className="h-96 w-full" />
					))}
				</div>
			</section>
		</main>
	);
}
