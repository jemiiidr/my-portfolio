import ContactForm from "@/components/sections/Contact/ContactForm";

export default function ContactHero() {
	return (
		<section className="relative grid min-h-screen place-items-center overflow-hidden bg-blk1 px-6 py-28 text-cream md:px-10">
			<div className="relative z-10 mx-auto w-full max-w-3xl text-center">
				<p className="animate-contact-fade-up text-xs font-medium uppercase tracking-[0.45em] text-muted-cream">
					Send me a message
				</p>

				<h1 className="mt-6 animate-contact-fade-up-delay-1 text-5xl font-black leading-[0.95] tracking-[-0.07em] md:text-7xl">
					<span>Let&apos;s work</span>{" "}
					<span className="inline-block align-baseline leading-[0.95] text-logic">
						together
					</span>
				</h1>

				<p className="mx-auto mt-6 max-w-md animate-contact-fade-up-delay-2 text-xl font-bold leading-tight text-muted-cream md:text-2xl">
					Have a specific inquiry or partnership request? Fill out the form here
					and I&apos;ll get back to you asap.
				</p>

				<div className="mx-auto mt-10 max-w-2xl text-left">
					<ContactForm />
				</div>
			</div>
		</section>
	);
}
