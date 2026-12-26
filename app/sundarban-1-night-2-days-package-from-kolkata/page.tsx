import Image from "next/image";
import Sundarban1Night from "@/components/sundarban-1-night-2days/Sundarban1Night";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

export const metadata = {
	title: "Sundarban 1 Night 2 Days Package from Kolkata | Best Weekend Tour",
	description:
		"Book the best Sundarban 1 Night 2 Days Package from Kolkata with boat safari, comfortable accommodation, sightseeing, local cuisine, and guided tours.",
	alternates: {
		canonical: "https://sundarbanbengaltrip.com/sundarban-1-night-2-days-package-from-kolkata",
	},
	keywords: [
		"Sundarban 1 Night 2 Days Package from Kolkata",
		"Kolkata to Sundarban Tour Package",
		"Sundarban Weekend Tour",
		"1 Night 2 Days Sundarban Tour",
		"Sundarban Travel Package",
		"Sundarban Boat Safari Tour",
		"Sundarban Holiday Package",
	],
};

export default function Page() {
	return (
		<>
			{/* Schema Markup */}
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@graph": [
							{
								"@type": "WebPage",
								"@id": "https://sundarbanbengaltrip.com/sundarban-1-night-2-days-package-from-kolkata/#webpage",
								"url": "https://sundarbanbengaltrip.com/sundarban-1-night-2-days-package-from-kolkata",
								"name": "Sundarban 1 Night 2 Days Package From Kolkata",
								"headline": "Best Sundarban 1 Night 2 Days Package From Kolkata",
								"description": "Affordable 1 night 2 days Sundarban package from Kolkata including boat safari, meals, sightseeing, resort stay and guided travel experience.",
								"inLanguage": "en-IN",
								"isPartOf": {
									"@id": "https://sundarbanbengaltrip.com/#website"
								},
								"about": {
									"@id": "https://sundarbanbengaltrip.com/#organization"
								},
								"breadcrumb": {
									"@id": "https://sundarbanbengaltrip.com/sundarban-1-night-2-days-package-from-kolkata/#breadcrumb"
								}
							},
							{
								"@type": "TouristTrip",
								"@id": "https://sundarbanbengaltrip.com/sundarban-1-night-2-days-package-from-kolkata/#trip",
								"name": "Sundarban 1 Night 2 Days Package From Kolkata",
								"description": "2 days 1 night Sundarban tour package including resort stay, jungle safari, local sightseeing, meals and boat safari.",
								"image": [
									"https://sundarbanbengaltrip.com/assets/og-image.png"
								],
								"touristType": [
									"Families",
									"Couples",
									"Weekend Travelers",
									"Adventure Travelers"
								],
								"itinerary": [
									"Day 1 - Pickup, transfer, boat safari, sightseeing and resort stay",
									"Day 2 - Sunrise experience, village tour, breakfast and return journey"
								],
								"provider": {
									"@id": "https://sundarbanbengaltrip.com/#organization"
								},
								"offers": {
									"@type": "Offer",
									"priceCurrency": "INR",
									"price": "2499",
									"url": "https://sundarbanbengaltrip.com/sundarban-1-night-2-days-package-from-kolkata"
								}
							},
							{
								"@type": "AggregateRating",
								"ratingValue": "4.9",
								"reviewCount": "154"
							},
							{
								"@type": "Review",
								"author": {
									"@type": "Person",
									"name": "Sayan Ghosh"
								},
								"reviewRating": {
									"@type": "Rating",
									"ratingValue": "5",
									"bestRating": "5"
								},
								"reviewBody": "Perfect short Sundarban trip with peaceful resort stay, tasty food and exciting boat safari."
							},
							{
								"@type": "FAQPage",
								"@id": "https://sundarbanbengaltrip.com/sundarban-1-night-2-days-package-from-kolkata/#faq",
								"mainEntity": [
									{
										"@type": "Question",
										"name": "Is 1 night 2 days enough for Sundarban?",
										"acceptedAnswer": {
											"@type": "Answer",
											"text": "Yes, a 1 night 2 days package is ideal for experiencing Sundarban sightseeing and boat safari."
										}
									},
									{
										"@type": "Question",
										"name": "What is included in the package?",
										"acceptedAnswer": {
											"@type": "Answer",
											"text": "The package includes meals, sightseeing, resort stay, transport support and boat safari."
										}
									},
									{
										"@type": "Question",
										"name": "Is pickup available from Kolkata?",
										"acceptedAnswer": {
											"@type": "Answer",
											"text": "Yes, pickup and transport arrangements from Kolkata are available."
										}
									}
								]
							},
							{
								"@type": "BreadcrumbList",
								"@id": "https://sundarbanbengaltrip.com/sundarban-1-night-2-days-package-from-kolkata/#breadcrumb",
								"itemListElement": [
									{
										"@type": "ListItem",
										"position": 1,
										"name": "Home",
										"item": "https://sundarbanbengaltrip.com/"
									},
									{
										"@type": "ListItem",
										"position": 2,
										"name": "Sundarban 1 Night 2 Days Package From Kolkata",
										"item": "https://sundarbanbengaltrip.com/sundarban-1-night-2-days-package-from-kolkata"
									}
								]
							},
							{
								"@type": "ImageObject",
								"contentUrl": "https://sundarbanbengaltrip.com/assets/og-image.png",
								"name": "Sundarban 1 Night 2 Days Tour",
								"description": "Boat safari and resort stay experience in Sundarban."
							}
						]
					})
				}}
			/>
			<main className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
				<Navbar />
				<PageHeader
					title="Sundarban 1 Night 2 Days Package from Kolkata"
					subtitle="Perfect weekend getaway — boat safari, resort stay, meals, and guided excursions"
					backgroundImage="/assets/hero-sundarban.webp"
				/>

				{/* Short Sundarban Holiday Tips */}
				<section className="py-10 md:py-16 bg-background border-t border-border/40">
					<div className="container">
						<div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center">
							<div className="relative h-64 sm:h-80 lg:h-[340px] w-full rounded-2xl overflow-hidden shadow-md border border-border/40">
								<Image
									src="/assets/houseboat.webp"
									alt="Sundarban 1 night 2 days houseboat safari tour from Kolkata"
									fill
									sizes="(max-width: 1024px) 100vw, 40vw"
									quality={75}
									loading="lazy"
									className="object-cover"
								/>
							</div>

							<div className="space-y-4">
								<h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
									How to Make the Most of a Short Sundarban Holiday in Just Two Days
								</h2>
								<p className="text-sm md:text-base text-muted-foreground leading-relaxed">
									To make the most of just two days, decide which rivers and lookouts are most suitable and avoid attempting to visit more remote areas – which will take up valuable boat time. On day one become familiar with your boat and enjoy some spectacular river scenery in the late afternoon. Prepare for your second day (generally when most exploring takes place) by recharging cameras and bringing along extra clothing (for colder periods) and a small bag containing sun-cream, glasses and a hat – plus any other required items. Also allocate specific times on the boat to watch birds, take photographs and appreciate the &lsquo;mangrove jungle&rsquo; – which enhances any holiday. Lastly, check when you will be returning in the afternoon to allow those going on weekends to plan their travel so they can get back without worry.
								</p>
							</div>
						</div>
					</div>
				</section>

				<Sundarban1Night />
				<Footer />
			</main>
		</>
	);
}
