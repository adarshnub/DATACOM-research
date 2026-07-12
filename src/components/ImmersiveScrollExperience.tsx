"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Network, ShieldCheck, Zap } from "lucide-react";
import type { CSSProperties } from "react";
import { useState } from "react";
import { DatacomMotion } from "./DatacomMotion";
import { NetworkCoreIsland } from "./NetworkCoreIsland";
import Shuffle from "./Shuffle";
import type { CoreFocus } from "./three/NetworkCoreScene";

type SystemCard = {
  num: string;
  eyebrow: string;
  title: string;
  copy: string;
  href: string;
  image: string;
  imageAlt: string;
  color: string;
  tags: string[];
};

const systems: SystemCard[] = [
  {
    num: "01",
    eyebrow: "Copper",
    title: "Copper cabling, connectivity, and patch cords.",
    copy: "CAT6, CAT6A, CAT8 cables, keystone jacks, plugs, patch panels, faceplates, adapters, UTP and STP patch cords.",
    href: "/product-category/copper",
    image: "/assets/datacom/datacom-copper-cabinet.png",
    imageAlt: "Copper patch panels and red patch cords inside a network cabinet",
    color: "#A855F7",
    tags: ["CAT6", "CAT6A", "CAT8", "Patch panels"]
  },
  {
    num: "02",
    eyebrow: "Fiber optic",
    title: "Fiber cables, panels, splitters, and enclosures.",
    copy: "Indoor, indoor/outdoor, and outdoor fiber cables with patch panels, adapters, pigtails, patch cords, PLC splitters, micro ODF, DIN rail, DOME and inline enclosures.",
    href: "/product-category/fiber-optic",
    image: "/assets/datacom/datacom-fiber-panel.png",
    imageAlt: "Fiber optic patch panel with blue fiber routing",
    color: "#6366F1",
    tags: ["PLC splitter", "DOME", "DIN rail", "ODF"]
  },
  {
    num: "03",
    eyebrow: "Cabinets and power",
    title: "Cabinets, enclosures, PDUs, and datacenter products.",
    copy: "Floor standing cabinets, networking cabinets, server cabinets, accessories, cable management, wall mount cabinets, FTTH wall mount cabinets, outdoor cabinets, power distribution units, datacenter products, and BMS control cables.",
    href: "/product-category/cabinet-enclosures",
    image: "/assets/datacom/datacom-hero-infrastructure.png",
    imageAlt: "Datacom connected infrastructure product universe",
    color: "#42fcff",
    tags: ["PDU", "Server cabinets", "Outdoor cabinets", "BMS"]
  }
];

const solutionSections = [
  "Enterprise Network Solutions",
  "Data Center Solutions",
  "GPON Solutions",
  "Power Over Ethernet Solutions",
  "Internet Of Thing",
  "Outside Plant"
];

const featuredProducts = [
  {
    title: "Outdoor Telecom Cabinet with Air Condition",
    copy: "Outdoor cabinets protect customer equipment from extreme weather conditions, vandalism, dust, rain, snow, and dripping water.",
    href: "/products"
  },
  {
    title: "Ultra Slim 28 AWG STP/UTP Patch Cord",
    copy: "Cat6/Cat6A ultra slim patch cords use a 3.6 +/- 0.3mm diameter 4-pair cable terminated with 50-micron gold plated modular plugs.",
    href: "/products"
  },
  {
    title: "Patch-Free Splice Enclosure with Splitter Modules",
    copy: "Patch-free fiber optic distribution boxes support FTTX network applications, fiber splicing, and distribution.",
    href: "/products"
  },
  {
    title: "Field Termination Plug",
    copy: "Cat6A shielded tool-free short field termination RJ45 connectors provide strong network cabling performance.",
    href: "/products"
  },
  {
    title: "DIN Rail",
    copy: "Outdoor-rated fiber termination boxes are designed for outdoor fiber termination and FTTH applications with IP55 and IP65 ratings.",
    href: "/product-category/fiber-optic"
  },
  {
    title: "Datacenter Server Cabinet, DCS-Series",
    copy: "Floor standing cabinets are designed for communication rooms, networking applications, and data centers.",
    href: "/product-category/cabinet-enclosures"
  },
  {
    title: "Outdoor Cat6A S/FTP Cable",
    copy: "Outdoor shielded cable extends LAN infrastructure beyond premises and into robust exterior installations.",
    href: "/product-category/copper"
  },
  {
    title: "Pre-Terminated MPO/MTP",
    copy: "Pre-terminated plug-and-go fiber systems support rapid, expandable, high-speed fiber deployment.",
    href: "/product-category/fiber-optic"
  },
  {
    title: "Rack Mount 2x32 PLC Splitter",
    copy: "1U rack mount SC/APC and LC/APC splitters provide compact FTTH reliability and performance.",
    href: "/product-category/fiber-optic"
  }
];

const references = [
  ["Healthcare", "Al-Sharq Dibba Hospital", "Major Hospital at Dibba - Al Fujairah"],
  ["Residential", "Baniyas North Development", "Large Residential Housing Development Project - Baniyas Abu Dhabi."],
  ["Residential", "Cherrywood Townhouses", "Large Residential Housing Development Project - Dubai."],
  ["Government", "Hatta Community Center", "Community Center at Hatta - Dubai"],
  ["Healthcare", "Mediclinic Reem Mall", "Large Clinic at Reem Mall - Abu Dhabi"],
  ["Education", "Mohammed V University Ajman", "University at Ajman"],
  ["EXPO", "Poland Pavilion - EXPO 2020", "Country Pavilion - Expo 2020"],
  ["Residential", "Sterling Overview", "Big Commercial Complex - Dubai"],
  ["Residential", "Sterling Residence", "Big Residential Complex - Dubai"]
];

const advantages = [
  "Extended Warranty Promise",
  "Preferred by Telecom Operators",
  "Certified by UL, Intertek, Force Technologies, GHMT, and Wimpey",
  "Trusted Brand for Large Projects.",
  "Committed to Excellent Customer Service"
];

const coreStories: Record<CoreFocus, { label: string; copy: string; href: string }> = {
  core: { label: "Explore the system", copy: "One engineered backbone for every connection your project depends on.", href: "/products" },
  fiber: { label: "Fiber optic", copy: "High-capacity optical pathways for campuses, data centers, GPON, and outside plant.", href: "/product-category/fiber-optic" },
  copper: { label: "Copper systems", copy: "CAT6, CAT6A, and CAT8 channels built for dependable enterprise performance.", href: "/product-category/copper" },
  power: { label: "Power and PoE", copy: "Cabinet power, PoE, and accessories designed as one serviceable rack layer.", href: "/product-category/cabinet-enclosures" }
};

export function ImmersiveScrollExperience() {
  const [coreFocus, setCoreFocus] = useState<CoreFocus>("core");
  const activeStory = coreStories[coreFocus];

  return (
    <DatacomMotion>
      <div className="dc-site">
        <section className="dc-suburbia-hero" aria-label="Explore the Datacom network core">
          <div className="dc-suburbia-wordmark" aria-hidden="true">DATACOM</div>
          <div className="dc-suburbia-heading">
            <Shuffle
              text="DATACOM 2.0"
              tag="span"
              shuffleDirection="right"
              duration={0.35}
              animationMode="evenodd"
              shuffleTimes={1}
              ease="power3.out"
              stagger={0.03}
              threshold={0.1}
              triggerOnce={true}
              triggerOnHover
              respectReducedMotion={true}
              loop={false}
              loopDelay={0}
            />
            <h1>BUILD THE<br />BACKBONE</h1>
          </div>
          <div className="dc-suburbia-model">
            <NetworkCoreIsland focus={coreFocus} onFocus={setCoreFocus} />
          </div>
          <div className="dc-suburbia-hint" aria-live="polite">
            <span>Click the nodes</span>
            <strong>{activeStory.label}</strong>
          </div>
          <div className="dc-suburbia-foot">
            <p>{activeStory.copy}</p>
            <Link className="dc-suburbia-cta" href={activeStory.href}>
              {activeStory.label} <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="dc-product-slice dc-reveal" aria-label="Datacom generated asset story">
          <div className="dc-slice-copy">
            <span className="dc-kicker">Products</span>
            <h2>End to end structured cabling products.</h2>
            <p>
              Copper, fiber optic, cabinets, enclosures, power distribution units, datacenter products, and BMS
              control cables arranged as one ICT portfolio.
            </p>
            <Link className="dc-button primary" href="/products">
              Explore products <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="dc-slice-media">
            <Image
              src="/assets/datacom/datacom-hero-infrastructure.png"
              alt="Generated Datacom infrastructure product universe"
              fill
              priority
              sizes="(max-width: 900px) 92vw, 720px"
            />
          </div>
        </section>

        <section className="dc-system-overview dc-reveal" aria-label="Datacom system overview">
          <div className="dc-system-intro">
            <span className="dc-kicker">Advanced solutions</span>
            <h2>Enhanced datacenter and network solutions.</h2>
            <p>
              DATACOM groups its portfolio around enterprise networks, data centers, GPON, Power over Ethernet,
              Internet of Things, and outside plant infrastructure.
            </p>
          </div>
          <div className="dc-system-map">
            {solutionSections.map((solution, index) => (
              <article key={solution} style={{ "--accent": systems[index % systems.length].color } as CSSProperties}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{solution}</h3>
                <p>
                  A focused DATACOM solution path for consultants, system integrators, distributors, and project
                  teams.
                </p>
                <Link href="/solutions">Explore</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="dc-layer-grid dc-reveal" aria-label="Product layers">
          {systems.map((system, index) => (
            <article key={system.num} className="dc-layer-card" style={{ "--accent": system.color } as CSSProperties}>
              <div className="dc-layer-media">
                <Image src={system.image} alt={system.imageAlt} fill sizes="(max-width: 900px) 92vw, 33vw" />
              </div>
              <div className="dc-layer-copy">
                <span>{system.num}</span>
                <h3>{system.title}</h3>
                <p>{system.copy}</p>
                <ul>
                  {system.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <Link href={system.href}>
                  Open layer <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <small>{String(index + 1).padStart(2, "0")}</small>
            </article>
          ))}
        </section>

        <section className="dc-featured-products dc-reveal" aria-label="Featured products">
          <div className="dc-section-head">
            <span className="dc-kicker">Featured Products</span>
            <h2>Products currently highlighted by DATACOM.</h2>
          </div>
          <div className="dc-featured-grid">
            {featuredProducts.map((product, index) => (
              <article key={product.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{product.title}</h3>
                <p>{product.copy}</p>
                <Link href={product.href}>
                  Explore <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="dc-about-current dc-reveal" aria-label="About Datacom">
          <span className="dc-kicker">About Us</span>
          <h2>A Pioneer in Information and Communication Technology Solutions</h2>
          <p>
            Datacom is a global manufacturer of Information Communications Technology solutions and services.
            Established in 2006 in Zurich, Switzerland, the company has grown into a reliable solution partner in the
            MENA region.
          </p>
          <p>
            Since 2018, Datacom has been headquartered in Dubai, U.A.E, with an office in Riyadh, KSA, under Sharafi
            Holding, a business conglomerate operating across 15 global locations and serving 45 countries.
          </p>
          <p>
            The portfolio includes Local Area Networks, Data Center connectivity, OSP, Power over Ethernet, and
            Internet of Things solutions.
          </p>
        </section>

        <section className="dc-references dc-reveal" aria-label="Datacom references">
          <div className="dc-section-head">
            <span className="dc-kicker">References</span>
            <h2>Projects across healthcare, residential, government, education, and EXPO environments.</h2>
          </div>
          <div className="dc-reference-grid">
            {references.map(([sector, title, copy]) => (
              <article key={`${sector}-${title}`}>
                <span>{sector}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="dc-proof dc-reveal" aria-label="Datacom delivery proof">
          {advantages.map((advantage, index) => {
            const Icon = index === 0 ? ShieldCheck : index === 1 ? Network : Zap;
            return (
              <div key={advantage}>
                <Icon size={22} aria-hidden="true" />
                <span>Datacom advantage</span>
                <strong>{advantage}</strong>
              </div>
            );
          })}
        </section>

        <section className="dc-final dc-reveal">
          <span className="dc-kicker">Get In Touch</span>
          <h2>Headquartered in Dubai with a branch in Riyadh.</h2>
          <p>
            PO Box: 24120, 3rd floor, S19, Hotel office suites, Al Jaddaf Waterfront - Dubai, United Arab Emirates.
            Call +971 4285 8448 or contact info@datacom-networking.com.
          </p>
          <Link className="dc-button primary" href="/contact">
            Talk to an expert <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </DatacomMotion>
  );
}
