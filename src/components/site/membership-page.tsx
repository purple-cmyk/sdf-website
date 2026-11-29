// import { Link } from "@tanstack/react-router";
// import { ArrowLeft, Mail, Sparkles } from "lucide-react";

// const plans = [
//   {
//     type: "Student Plan",
//     options: ["Yearly"],
//     details: "Designed for students, researchers, and early-career learners.",
//     action: "Apply",
//     href: "mailto:membership@cybersecuritysociety.org?subject=Student%20Membership%20Application",
//   },
//   {
//     type: "Individual Professional",
//     options: ["Yearly", "5-yearly", "Lifetime"],
//     details: "For practicing professionals and investigators seeking long-term engagement.",
//     action: "Apply",
//     href: "mailto:membership@cybersecuritysociety.org?subject=Professional%20Membership%20Application",
//   },
// ];

// const corporateBands = [
//   {
//     band: "< 50L",
//     tiers: [
//       { duration: "Yearly", price: "₹15,000", href: "#" },
//       { duration: "5-Yearly", price: "₹60,000", href: "#" },
//       { duration: "Lifetime", price: "₹1,25,000", href: "#" },
//     ],
//   },
//   {
//     band: "< 1 Cr",
//     tiers: [
//       { duration: "Yearly", price: "₹25,000", href: "#" },
//       { duration: "5-Yearly", price: "₹1,00,000", href: "#" },
//       { duration: "Lifetime", price: "₹2,00,000", href: "#" },
//     ],
//   },
//   {
//     band: "< 3 Cr",
//     tiers: [
//       { duration: "Yearly", price: "₹40,000", href: "#" },
//       { duration: "5-Yearly", price: "₹1,60,000", href: "#" },
//       { duration: "Lifetime", price: "₹3,25,000", href: "#" },
//     ],
//   },
//   {
//     band: "< 10 Cr",
//     tiers: [
//       { duration: "Yearly", price: "₹60,000", href: "#" },
//       { duration: "5-Yearly", price: "₹2,40,000", href: "#" },
//       { duration: "Lifetime", price: "₹4,75,000", href: "#" },
//     ],
//   },
// ];

// const contactBand = {
//   band: "< 100 Cr",
//   details: "Custom institutional partnerships and strategic collaboration terms.",
//   action: "Contact us",
//   href: "mailto:hello@cybersecuritysociety.org?subject=Corporate%20Membership%20Inquiry",
// };

// function PriceOption({
//   duration,
//   price,
//   href,
// }: {
//   duration: string;
//   price: string;
//   href: string;
// }) {
//   return (
//     <a
//       href={href}
//       className="group relative flex h-16 flex-col items-center justify-center overflow-hidden rounded-md border border-border bg-background px-3 text-center transition-colors hover:border-primary"
//     >
//       <div className="flex flex-col items-center transition-all duration-200 ease-out group-hover:-translate-y-8 group-hover:opacity-0">
//         <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
//           {duration}
//         </span>
//         <span className="text-sm font-medium text-foreground">{price}</span>
//       </div>

//       <div className="absolute inset-0 flex translate-y-8 items-center justify-center gap-1.5 text-sm font-medium text-primary opacity-0 transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100">
//         <Sparkles className="h-3.5 w-3.5" />
//         Apply now
//       </div>
//     </a>
//   );
// }

// function CorporateBandCard({
//   band,
//   tiers,
// }: {
//   band: string;
//   tiers: { duration: string; price: string; href: string }[];
// }) {
//   return (
//     <div className="rounded-sm border border-border bg-surface/40 p-6">
//       <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Turnover</p>
//       <h3 className="mt-2 font-display text-2xl tracking-tight">{band}</h3>
//       <div className="mt-5 grid grid-cols-3 gap-2">
//         {tiers.map((tier) => (
//           <PriceOption key={tier.duration} {...tier} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export function MembershipPage() {
//   return (
//     <div className="min-h-screen bg-background text-foreground">
//       <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
//         <Link
//           to="/"
//           className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back home
//         </Link>

//         <div className="mt-10 max-w-3xl">
//           <p className="eyebrow">Membership</p>
//           <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.94] tracking-[-0.05em]">
//             Apply for Membership
//           </h1>
//           <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
//             Join the Society of Digital Forensic to support research, professional practice, and community building in digital evidence, cyber investigations, and secure systems.
//           </p>
//         </div>

//         <div className="mt-12 overflow-hidden rounded-sm border border-border bg-surface/40">
//           <div className="overflow-x-auto">
//             <table className="min-w-full border-separate border-spacing-0 text-left">
//               <thead>
//                 <tr className="bg-surface/80 text-sm uppercase tracking-[0.18em] text-muted-foreground">
//                   <th className="border-b border-border px-5 py-4 font-medium">Member Type</th>
//                   <th className="border-b border-border px-5 py-4 font-medium">Plan</th>
//                   <th className="border-b border-border px-5 py-4 font-medium">Details</th>
//                   <th className="border-b border-border px-5 py-4 font-medium">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {plans.map((plan) => (
//                   <tr key={plan.type} className="align-top">
//                     <td className="border-b border-border px-5 py-5 font-display text-xl tracking-tight text-foreground">
//                       {plan.type}
//                     </td>
//                     <td className="border-b border-border px-5 py-5">
//                       <div className="flex flex-wrap gap-2">
//                         {plan.options.map((option) => (
//                           <span
//                             key={option}
//                             className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-primary"
//                           >
//                             {option}
//                           </span>
//                         ))}
//                       </div>
//                     </td>
//                     <td className="border-b border-border px-5 py-5 text-sm leading-relaxed text-muted-foreground">
//                       {plan.details}
//                     </td>
//                     <td className="border-b border-border px-5 py-5">
//                       <a
//                         href={plan.href}
//                         className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/10"
//                       >
//                         <Sparkles className="h-4 w-4" />
//                         {plan.action}
//                       </a>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         <div className="mt-16">
//           <h2 className="font-display text-2xl tracking-tight md:text-3xl">Corporate membership</h2>
//           <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
//             Companies apply under the relevant turnover band below. Hover a price to apply, or reach out for anything above 100 Cr.
//           </p>

//           <div className="mt-6 grid gap-4 sm:grid-cols-2">
//             {corporateBands.map((band) => (
//               <CorporateBandCard key={band.band} {...band} />
//             ))}
//           </div>

//           <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-sm border border-border bg-surface/30 p-6 sm:flex-row sm:items-center">
//             <div>
//               <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Turnover</p>
//               <h3 className="mt-2 font-display text-2xl tracking-tight">{contactBand.band}</h3>
//               <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
//                 {contactBand.details}
//               </p>
//             </div>
//             <a
//               href={contactBand.href}
//               className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/10"
//             >
//               <Mail className="h-4 w-4" />
//               {contactBand.action}
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { Link } from "@tanstack/react-router";
import { ArrowLeft, Mail } from "lucide-react";
import iDefenceImage from "@/assets/iDefence.webp";

const signupFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSf3MpkGm82EpVyrk54oAECx9tFwtE7qN5hYJkHNsbl4jb8OEg/viewform";
const corporateFormUrl = "https://forms.gle/pTfB5ULUERtoqnVH7";
const corporateEmailUrl = "mailto:office@societyofdigitalforensic.com";

const membershipPlans = [
  {
    type: "Student Plan",
    details:
      "Designed for students, researchers, and early-career learners.",
    yearly: "₹500",
    fiveYear: "",
    lifetime: "",
    yearlyHref: signupFormUrl,
    fiveYearHref: signupFormUrl,
    lifetimeHref: signupFormUrl,
  },
  {
    type: "Individual Plan",
    details:
      "For practicing professionals and investigators seeking long-term engagement.",
    yearly: "₹1,000",
    fiveYear: "₹4,000",
    lifetime: "₹10,000",
    yearlyHref: signupFormUrl,
    fiveYearHref: signupFormUrl,
    lifetimeHref: signupFormUrl,
  },
  {
    type: "Corporate with Turnover Below ₹50 Lakh",
    details: "For organizations with turnover below ₹50 lakh.",
    yearly: "₹25,000",
    fiveYear: "₹1,00,000",
    lifetime: "₹1,50,000",
    yearlyHref: corporateFormUrl,
    fiveYearHref: corporateFormUrl,
    lifetimeHref: corporateFormUrl,
  },
  {
    type: "Corporate with Turnover ₹50 Lakh – ₹1 Crore",
    details: "For organizations with turnover from ₹50 lakh to ₹1 crore.",
    yearly: "₹50,000",
    fiveYear: "₹2,00,000",
    lifetime: "₹3,00,000",
    yearlyHref: corporateFormUrl,
    fiveYearHref: corporateFormUrl,
    lifetimeHref: corporateFormUrl,
  },
  {
    type: "Corporate with Turnover ₹1 – ₹3 Crore",
    details: "For organizations with turnover from ₹1 crore to ₹3 crore.",
    yearly: "₹1,25,000",
    fiveYear: "₹5,00,000",
    lifetime: "₹7,50,000",
    yearlyHref: corporateFormUrl,
    fiveYearHref: corporateFormUrl,
    lifetimeHref: corporateFormUrl,
  },
  {
    type: "Corporate with Turnover ₹3 – ₹10 Crore",
    details: "For organizations with turnover from ₹3 crore to ₹10 crore.",
    yearly: "₹2,00,000",
    fiveYear: "₹8,00,000",
    lifetime: "₹10,00,000",
    yearlyHref: corporateFormUrl,
    fiveYearHref: corporateFormUrl,
    lifetimeHref: corporateFormUrl,
  },
  {
    type: "Corporate with Turnover ₹10 – ₹50 Crore",
    details: "For organizations with turnover from ₹10 crore to ₹50 crore.",
    yearly: "₹3,00,000",
    fiveYear: "₹12,00,000",
    lifetime: "₹15,00,000",
    yearlyHref: corporateFormUrl,
    fiveYearHref: corporateFormUrl,
    lifetimeHref: corporateFormUrl,
  },
  {
    type: "Corporate with Turnover ₹50 – ₹100 Crore",
    details: "For organizations with turnover from ₹50 crore to ₹100 crore.",
    yearly: "₹5,00,000",
    fiveYear: "₹17,50,000",
    lifetime: "₹20,00,000",
    yearlyHref: corporateEmailUrl,
    fiveYearHref: corporateEmailUrl,
    lifetimeHref: corporateEmailUrl,
  },
  {
    type: "Corporate with Turnover ₹100 Crore+",
    details:
      "Custom institutional partnerships and strategic collaboration terms.",
    yearly: "Custom",
    fiveYear: "Custom",
    lifetime: "Custom",
    yearlyHref: corporateEmailUrl,
    fiveYearHref: corporateEmailUrl,
    lifetimeHref: corporateEmailUrl,
  },
];

function PriceOption({
  price,
  href,
  showOriginalPrice = false,
}: {
  price: string;
  href: string;
  showOriginalPrice?: boolean;
}) {
  if (!price) {
    return <div className="h-16 rounded-md bg-transparent" />;
  }

  const originalPrice = showOriginalPrice
    ? `₹${Number(price.replace(/[^\d]/g, "")) * 2}`
    : "";

  return (
    <a
      href={href}
      className="group relative flex h-16 flex-col items-center justify-center overflow-hidden rounded-md border border-border bg-background px-2.5 text-center transition-all duration-300 ease-out hover:border-primary/70 hover:bg-primary/5"
    >
      <div className="flex flex-col items-center transition-all duration-300 ease-out group-hover:-translate-y-7 group-hover:opacity-0">
        <div className="flex items-center justify-center gap-2">
          <span className="text-[15px] font-medium text-foreground md:text-[16px]">
            {price}
          </span>
          {showOriginalPrice && originalPrice ? (
            <span className="text-[16px] font-semibold text-red-400/80 line-through decoration-red-400/80 decoration-[1.5px] md:text-[18px]">
              {originalPrice}
            </span>
          ) : null}
        </div>
      </div>

      <div className="absolute inset-0 flex translate-y-7 items-center justify-center text-[15px] font-medium text-primary opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 md:text-[16px]">
        {price === "Custom" ? "Contact us" : "Apply now"}
      </div>
    </a>
  );
}

export function MembershipPage() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontSize: "1.15rem" }}>
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        {/* Back Home */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>

        {/* Header */}
        <div className="mt-10 max-w-3xl">
          <p className="eyebrow">Membership</p>

          <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.94] tracking-[-0.05em]">
            Apply for Membership
          </h1>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            Join the Society of Digital Forensic to support research,
            professional practice, and community building in digital evidence,
            cyber investigations, and secure systems.
          </p>

          <div className="mt-6 inline-flex items-center rounded-full border border-red-500/30 bg-red-500/5 px-3 py-1.5 text-[15px] font-semibold text-red-600 md:text-base">
            Inaugural Offer : 50% discount on all memberships for Students and Individuals.
          </div>
        </div>

        {/* Membership Table */}
        <div className="mt-12 overflow-hidden rounded-sm border border-border bg-surface/40">
          <div className="overflow-x-auto">
            <table className="min-w-[720px] w-full border-separate border-spacing-0">
              <thead>
                <tr className="bg-surface/80">
                  <th className="w-[32%] border-b border-border px-4 py-4 text-left font-medium">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground md:text-[12px]">
                      Member Type
                    </span>
                  </th>

                  <th className="w-[22%] border-b border-border px-2 py-4 text-center font-medium">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary md:text-[12px]">
                      1 Year*
                    </span>
                  </th>

                  <th className="w-[22%] border-b border-border px-2 py-4 text-center font-medium">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary md:text-[12px]">
                      5 Years
                    </span>
                  </th>

                  <th className="w-[24%] border-b border-border px-2 py-4 text-center font-medium">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary md:text-[12px]">
                      Lifetime
                    </span>
                  </th>
                </tr>
              </thead>

              <tbody>
                {membershipPlans.map((plan) => (
                  <tr
                    key={plan.type}
                    className="align-middle transition-colors hover:bg-surface/50"
                  >
                    <td className="border-b border-border px-4 py-5">
                      <h3 className="font-display text-[1.2rem] tracking-tight text-foreground md:text-[1.35rem]">
                        {plan.type}
                      </h3>
                    </td>

                    <td className="border-b border-border px-2 py-4">
                      <PriceOption
                        price={plan.yearly}
                        href={plan.yearlyHref}
                        showOriginalPrice={
                          plan.type === "Student Plan" || plan.type === "Individual Plan"
                        }
                      />
                    </td>

                    <td className="border-b border-border px-2 py-4">
                      <PriceOption
                        price={plan.fiveYear}
                        href={plan.fiveYearHref}
                        showOriginalPrice={
                          plan.type === "Student Plan" || plan.type === "Individual Plan"
                        }
                      />
                    </td>

                    <td className="border-b border-border px-2 py-4">
                      <PriceOption
                        price={plan.lifetime}
                        href={plan.lifetimeHref}
                        showOriginalPrice={
                          plan.type === "Student Plan" || plan.type === "Individual Plan"
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <section
          aria-labelledby="idefence-benefit-title"
          className="mt-10 grid overflow-hidden border border-primary/30 bg-surface/40 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
        >
          <div className="flex flex-col justify-center p-6 md:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
              Exclusive member benefit
            </p>
            <h2
              id="idefence-benefit-title"
              className="mt-3 font-display text-2xl tracking-tight md:text-3xl"
            >
              50% OFF iDefence journals and publications
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground md:text-base">
              Every membership plan includes 50% off purchases of iDefence
              journals and publications.
            </p>
          </div>
          <div className="flex items-center justify-center bg-white p-4 md:p-6">
            <img
              src={iDefenceImage}
              alt="iDefence 4N6 digital forensics publication cover"
              width={769}
              height={1088}
              className="max-h-[34rem] w-auto max-w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>

        <section
          aria-labelledby="membership-benefits-title"
          className="mt-10 border-y border-primary/30 bg-primary/5 px-5 py-7 md:px-8 md:py-9"
        >
          <h2
            id="membership-benefits-title"
            className="font-display text-2xl tracking-tight md:text-3xl"
          >
            Benefits of Membership
          </h2>

          <ol className="mt-6 grid gap-x-12 gap-y-5 md:grid-cols-2">
            <li className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground md:text-base">
              <span className="font-mono text-xs font-semibold text-primary">01</span>
              <span>Priority consideration for <b>Complimentary access to National and International events and conferences </b>organized by the Society, including <b>ICDF 2027</b>.</span>
            </li>
            <li className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground md:text-base">
              <span className="font-mono text-xs font-semibold text-primary">02</span>
              <span>Exclusive Discounts on <b>Conference Registration Fee and Sponsorship Fee</b> for society members.</span>
            </li>
            <li className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground md:text-base">
              <span className="font-mono text-xs font-semibold text-primary">03</span>
              <span>Exclusive access to the <b> Digital Forensics India Community</b> for Networking and Opportunities.</span>
            </li>
            <li className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground md:text-base">
              <span className="font-mono text-xs font-semibold text-primary">04</span>
              <span>Membership is valid for one financial year. Please reapply on 1st April each year to renew your membership.
                </span>
            </li>
          </ol>
        </section>

        {/* Information Note */}
        <div className="mt-6 flex items-start gap-3 rounded-sm border border-border bg-surface/30 p-5">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

          <p className="text-[15px] leading-relaxed text-muted-foreground md:text-[16px]">
            For any queries regarding membership, please reach out to us at <b>{"contact@societyofdigitalforensic.com "} </b>
          </p>
        </div>

        <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground md:text-[12px]">
        </p>
      </div>
    </div>
  );
}
