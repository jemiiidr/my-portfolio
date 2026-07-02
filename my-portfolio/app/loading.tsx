export default function Loading() {
	return (
		<main className="grid min-h-screen place-items-center bg-blk1 text-logic">
			<section className="animate-[loader-fade_700ms_ease-out_both] text-center">
				<div className="mx-auto grid size-20 place-items-center rounded-full bg-logic text-blk1">
					<span className="text-2xl font-black tracking-[-0.08em]">JD</span>
				</div>

				<p className="mt-6 text-xs font-black uppercase tracking-[0.4em]">
					Loading
				</p>

				<div className="mx-auto mt-5 h-1 w-40 overflow-hidden rounded-full bg-logic/20">
					<div className="h-full w-1/2 animate-pulse rounded-full bg-logic" />
				</div>
			</section>
		</main>
	);
}
