import { motion } from "framer-motion";
import { Mail, PhoneCall } from "lucide-react";

type ContactItem = {
	label: string;
	name: string;
	phone: string;
	href: string;
	email?: string;
};

const contacts: ContactItem[] = [
	{
		label: "SPOC",
		name: "Dr. Jitendra Parmar",
		phone: "+91 98260 37919",
		href: "tel:+919826037919",
        email:"jitendra.parmar@juet.ac.in"
	},
    {
		label: "Organizers",
		name: "Mr. Nitesh Panday",
		phone: "+91 883 958 4024",
		href: "tel:+918839584024",
		email: "niteshpandey46974@gmail.com",
	},
	{
		label: "Organizers",
		name: "Mr. Aditya Shrivastava",
		phone: "+91 7828716912",
		href: "tel:+917828716912",
        email:"iamadishri@gmail.com"
	}
	
] as const;

const ContactSection = () => {
	return (
		<section id="contact" className="relative py-24 px-4 overflow-hidden bg-[#0a0612]">
			<div
				aria-hidden
				className="absolute inset-0 pointer-events-none"
				style={{
					background: "radial-gradient(ellipse 60% 35% at 70% 20%, hsl(24 100% 50% / 0.12), transparent 65%)",
				}}
			/>

			<div className="relative z-10 max-w-6xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 16 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="text-center"
				>
					<h2 className="text-3xl md:text-5xl font-display font-bold text-white">
						Contact <span className="text-primary">Team</span>
					</h2>
					<p className="mt-4 text-white/70 text-sm md:text-base">Reach out for registrations, travel, accommodation, and event queries.</p>
				</motion.div>

				<div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
					{contacts.map((contact, index) => (
						<motion.a
							key={contact.name}
							href={contact.href}
							initial={{ opacity: 0, y: 18 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.08 }}
							className="group rounded-2xl border border-primary/30 bg-gradient-to-b from-[hsl(260_16%_12%/0.95)] to-[hsl(260_20%_7%/0.95)] px-5 py-5 shadow-[0_16px_35px_rgba(0,0,0,0.34)] transition-all duration-300 hover:border-primary/60"
							aria-label={`Call ${contact.name}`}
						>
							<div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary ring-1 ring-primary/40 transition-transform duration-300 group-hover:scale-105">
								<PhoneCall size={18} />
							</div>
							<p className="mt-4 text-[0.7rem] uppercase tracking-[0.18em] text-white/50">{contact.label}</p>
							<p className="mt-1 text-lg font-semibold text-white leading-tight">{contact.name}</p>
							<p className="mt-2 text-sm text-primary/90 tracking-wide">{contact.phone}</p>
							{contact.email ? (
								<span className="mt-2 inline-flex items-center gap-2 text-xs md:text-sm text-white/85 break-all">
									<Mail size={14} className="text-primary" />
									{contact.email}
								</span>
							) : null}
						</motion.a>
					))}
				</div>
			</div>
		</section>
	);
};

export default ContactSection;
