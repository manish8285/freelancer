import customWebsite from "../img/customwebsite.png";
import ecommerceImg from "../img/ecommerce.png";
import singlePageApp from "../img/singlepageapp.png";
import apiIntegration from "../img/apiintegration.png";
import performanceSeo from "../img/performanceseo.png";
import supportImg from "../img/support.png";

function ServicesSection() {
	return (
		<div id="services" className="section relative pt-20 pb-8 md:pt-16 md:pb-0 bg-white">
			<div className="container xl:max-w-6xl mx-auto px-4">

				<header className="text-center mx-auto mb-12 lg:px-20">
					<h2 className="text-2xl leading-normal mb-2 font-bold text-black">Services</h2>
					<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 100 60" style={{ margin: "0 auto", height: "35px" }} xmlSpace="preserve">
						<circle cx="50.1" cy="30.4" r="5" className="stroke-primary" style={{ fill: "transparent", strokeWidth: "2", strokeMiterlimit: "10" }}></circle>
						<line x1="55.1" y1="30.4" x2="100" y2="30.4" className="stroke-primary" style={{ strokeWidth: "2", strokeMiterlimit: "10" }}></line>
						<line x1="45.1" y1="30.4" x2="0" y2="30.4" className="stroke-primary" style={{ strokeWidth: "2", strokeMiterlimit: "10" }}></line>
					</svg>
					<p className="text-gray-500 leading-relaxed font-light text-xl mx-auto pb-2">Freelance web development — from concept to production.</p>
				</header>

				<div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
					<div className="wow fadeInUp" data-wow-duration="1s">
						<div className="flex h-full min-h-[220px] w-full flex-col items-center justify-start px-6 py-8 sm:px-8 lg:px-10 bg-gray-50 border-b border-gray-100 transform transition duration-300 ease-in-out hover:-translate-y-2">
							<img src={customWebsite} alt="custom website" className="mx-auto mb-2 w-10 h-10" />
							<h3 className="text-lg leading-normal mb-2 font-semibold text-black">Custom Websites</h3>
							<p className="text-gray-500 flex-1">Responsive websites tailored to your brand and goals.</p>
						</div>
					</div>

					<div className="wow fadeInUp" data-wow-duration="1s" data-wow-delay=".1s">
						<div className="flex h-full min-h-[220px] w-full flex-col items-center justify-start px-6 py-8 sm:px-8 lg:px-10 bg-gray-50 border-b border-gray-100 transform transition duration-300 ease-in-out hover:-translate-y-2">
							<img src={ecommerceImg} alt="ecommerce" className="mx-auto mb-2 w-10 h-10" />
							<h3 className="text-lg leading-normal mb-2 font-semibold text-black">E‑commerce</h3>
							<p className="text-gray-500 flex-1">Store setup, payment integration, and product workflows.</p>
						</div>
					</div>

					<div className="wow fadeInUp" data-wow-duration="1s" data-wow-delay=".3s">
						<div className="flex h-full min-h-[220px] w-full flex-col items-center justify-start px-6 py-8 sm:px-8 lg:px-10 bg-gray-50 border-b border-gray-100 transform transition duration-300 ease-in-out hover:-translate-y-2">
							<img src={singlePageApp} alt="spa" className="mx-auto mb-2 w-10 h-10" />
							<h3 className="text-lg leading-normal mb-2 font-semibold text-black">Single Page Apps / React</h3>
							<p className="text-gray-500 flex-1">Modern SPAs with React, Next.js and client-side routing.</p>
						</div>
					</div>

					<div className="wow fadeInUp" data-wow-duration="1s">
						<div className="flex h-full min-h-[220px] w-full flex-col items-center justify-start px-6 py-8 sm:px-8 lg:px-10 bg-gray-50 border-b border-gray-100 transform transition duration-300 ease-in-out hover:-translate-y-2">
							<img src={apiIntegration} alt="api integration" className="mx-auto mb-2 w-10 h-10" />
							<h3 className="text-lg leading-normal mb-2 font-semibold text-black">API Integrations</h3>
							<p className="text-gray-500 flex-1">Connect third‑party APIs, build REST/GraphQL backends.</p>
						</div>
					</div>

					<div className="wow fadeInUp" data-wow-duration="1s" data-wow-delay=".1s">
						<div className="flex h-full min-h-[220px] w-full flex-col items-center justify-start px-6 py-8 sm:px-8 lg:px-10 bg-gray-50 border-b border-gray-100 transform transition duration-300 ease-in-out hover:-translate-y-2">
							<img src={performanceSeo} alt="performance and seo" className="mx-auto mb-2 w-10 h-10" />
							<h3 className="text-lg leading-normal mb-2 font-semibold text-black">Performance & SEO</h3>
							<p className="text-gray-500 flex-1">Site speed, accessibility, and SEO best practices to improve discovery.</p>
						</div>
					</div>

					<div className="wow fadeInUp" data-wow-duration="1s" data-wow-delay=".3s">
						<div className="flex h-full min-h-[220px] w-full flex-col items-center justify-start px-6 py-8 sm:px-8 lg:px-10 bg-gray-50 border-b border-gray-100 transform transition duration-300 ease-in-out hover:-translate-y-2">
							<img src={supportImg} alt="support" className="mx-auto mb-2 w-10 h-10" />
							<h3 className="text-lg leading-normal mb-2 font-semibold text-black">Maintenance & Support</h3>
							<p className="text-gray-500 flex-1">Ongoing updates, monitoring, and feature iterations.</p>
						</div>
					</div>
				</div>

				<div className="text-center">
					<a href="#contact" className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded">Get a quote</a>
				</div>
			</div>
		</div>
	);
}

export default ServicesSection;
