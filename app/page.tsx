"use client";

import Image from "next/image";
import { useState, type FormEvent, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  X,
  Phone,
  MessageCircle,
  MapPin,
  Snowflake,
  Droplets,
  Zap,
  PaintRoller,
  Wrench,
  CalendarCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const serviceImages = [
  "/images/service-ac.jpg.jpg",
  "/images/service-plumbing.jpg.jpg",
  "/images/service-electrical.jpg.jpg",
  "/images/painting.jpg.jpg",
  "/images/service-handyman.jpg.jpg",
  "/images/contracts.jpg.jpg",
];

const serviceIcons = [
  Snowflake,
  Droplets,
  Zap,
  PaintRoller,
  Wrench,
  CalendarCheck,
];

const faqs = siteConfig.faqs;

const theme: CSSProperties = {
  "--navy": siteConfig.branding.primary,
  "--navy-dark": siteConfig.branding.primaryDark,
  "--orange": siteConfig.branding.accent,
  "--surface": siteConfig.branding.surface,
  "--foreground": siteConfig.branding.text,
} as CSSProperties;

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);

  function sendQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "");
    const phone = String(form.get("phone") || "");
    const area = String(form.get("area") || "");
    const service = String(form.get("service") || "");
    const details = String(form.get("details") || "");

    const message = [
      "Hello, I would like to request a maintenance quotation.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Area: ${area}`,
      `Service: ${service}`,
      `Details: ${details}`,
    ].join("\n");

    window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main style={theme} className="overflow-hidden bg-white text-[#202832]">
      {/* DEMO NOTICE */}
      {siteConfig.demoMode && (
        <div className="bg-[#172536] px-4 py-2 text-center text-[11px] font-medium tracking-wide text-white">
          WEBSITE DEMONSTRATION — CONCEPT DESIGN
        </div>
      )}

      {/* HEADER */}
      <header className="relative z-50 border-b border-[#e9edf0] bg-white">
        <div className="mx-auto flex h-[82px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center bg-[#10243b] text-white">
              <Wrench size={21} strokeWidth={1.8} />
            </div>
            <div>
              <div className="text-[19px] font-bold leading-tight tracking-[-0.7px] text-[#10243b]">
                {siteConfig.companyName}
              </div>
              <div className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-[#7b8490]">
                Property Maintenance
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium text-[#4b5561] transition hover:text-[#e87524]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex h-[46px] items-center gap-3 bg-[#e87524] px-6 text-[13px] font-bold text-white transition hover:bg-[#c95d13]"
            >
              Request a Quote <ArrowUpRight size={16} />
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center border border-[#e5e8eb] text-[#10243b] lg:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="absolute left-0 right-0 top-full border-t border-[#e9edf0] bg-white px-6 py-5 shadow-xl lg:hidden">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="block border-b border-[#edf0f2] py-4 text-sm font-semibold text-[#10243b]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-5 flex h-12 items-center justify-center bg-[#e87524] text-sm font-bold text-white"
            >
              Request a Quote
            </a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="relative bg-[#10243b]">
        <div className="mx-auto grid min-h-[660px] max-w-[1440px] lg:grid-cols-[0.88fr_1.12fr]">
          <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2.5px] text-[#f29a56]">
              <span className="h-[2px] w-8 bg-[#e87524]" />
              {siteConfig.hero.eyebrow}
            </div>

            <h1 className="max-w-[650px] text-[46px] font-bold leading-[1.04] tracking-[-2.5px] text-white sm:text-[60px] lg:text-[70px]">
              {siteConfig.hero.headline}
              <span className="mt-1 block text-[#f29a56]">
                {siteConfig.hero.highlight}
              </span>
            </h1>

            <p className="mt-7 max-w-[470px] text-[15px] leading-8 text-[#d0d8e0]">
              {siteConfig.hero.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex h-[54px] items-center gap-3 bg-[#e87524] px-7 text-[13px] font-bold text-white transition hover:bg-[#c95d13]"
              >
                {siteConfig.hero.buttonText}
                <ArrowRight size={17} />
              </a>

              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[54px] items-center gap-3 border border-white/35 px-6 text-[13px] font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle size={17} />
                WhatsApp Us
              </a>
            </div>

            <div className="mt-14 grid max-w-[440px] grid-cols-2 border-t border-white/20 pt-6">
              <div className="flex items-center gap-3">
                <MapPin size={19} className="text-[#f29a56]" />
                <div>
                  <div className="text-[12px] font-semibold text-white">
                    Dubai, UAE
                  </div>
                  <div className="mt-1 text-[11px] text-[#aebbc8]">
                    Service enquiries
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 border-l border-white/20 pl-5">
                <Wrench size={19} className="text-[#f29a56]" />
                <div>
                  <div className="text-[12px] font-semibold text-white">
                    Multiple Services
                  </div>
                  <div className="mt-1 text-[11px] text-[#aebbc8]">
                    Home & commercial
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[360px] lg:min-h-full">
            <Image
              src="/images/hero-technician.jpg"
              alt="Maintenance technician working on a property"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#10243b]/30 via-transparent to-black/10" />
            <div className="absolute bottom-7 left-7 right-7 border-l-[3px] border-[#e87524] bg-white px-6 py-5 sm:bottom-10 sm:left-10 sm:right-auto sm:max-w-[330px]">
              <div className="text-[10px] font-bold uppercase tracking-[2px] text-[#e87524]">
                Property care
              </div>
              <div className="mt-2 text-[20px] font-semibold leading-snug text-[#10243b]">
                Keeping your property in good working order.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-b border-[#e8ebee] bg-white">
        <div className="mx-auto grid max-w-[1380px] grid-cols-2 px-5 py-7 sm:grid-cols-4 sm:px-8 lg:px-12">
          {[
            "Residential properties",
            "Commercial properties",
            "Maintenance enquiries",
            "Dubai service areas",
          ].map((item, index) => (
            <div
              key={item}
              className={`flex items-center gap-3 px-3 py-3 sm:px-5 ${
                index > 1 ? "hidden sm:flex" : ""
              } ${index !== 0 ? "border-l border-[#e8ebee]" : ""}`}
            >
              <Check size={17} className="shrink-0 text-[#e87524]" />
              <span className="text-[11px] font-semibold text-[#394653] sm:text-[12px]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 grid gap-8 border-b border-[#e5e8eb] pb-10 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2.5px] text-[#e87524]">
                <span className="h-[2px] w-8 bg-[#e87524]" />
                Our Services
              </div>

              <h2 className="max-w-[680px] text-[38px] font-bold leading-[1.1] tracking-[-1.8px] text-[#10243b] sm:text-[52px]">
                Property maintenance,
                <span className="block font-medium text-[#89939d]">
                  handled with care.
                </span>
              </h2>
            </div>

            <div>
              <p className="text-[14px] leading-7 text-[#65717d]">
                From essential repairs to ongoing property care, explore our
                range of maintenance services for residential and commercial
                properties across Dubai.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold text-[#10243b] transition hover:text-[#e87524]"
              >
                Discuss your requirements
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((item, index) => {
              const Icon = serviceIcons[index] || Wrench;
              const photo = serviceImages[index];

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveService(index);
                    document.getElementById("contact")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className="group block w-full text-left"
                >
                  <div className="relative h-[230px] overflow-hidden bg-[#edf0f2] sm:h-[250px]">
                    {photo ? (
                      <Image
                        src={photo}
                        alt={`${item.name} maintenance service`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Icon
                          size={54}
                          strokeWidth={1.1}
                          className="text-[#10243b]"
                        />
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 bg-[#10243b] px-4 py-3 text-[11px] font-bold tracking-[1px] text-white">
                      0{index + 1}
                    </div>

                    <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-white text-[#10243b] opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <ArrowUpRight size={19} />
                    </div>
                  </div>

                  <div className="border-b border-[#e5e8eb] pb-5 pt-6 transition-colors group-hover:border-[#e87524]">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[19px] font-bold tracking-[-0.4px] text-[#10243b]">
                        {item.name}
                      </h3>

                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-[#9aa3ac] transition group-hover:text-[#e87524]"
                      />
                    </div>

                    <p className="mt-3 max-w-[380px] text-[13px] leading-6 text-[#74808b]">
                      {item.description}
                    </p>

                    <div className="mt-5 text-[11px] font-bold uppercase tracking-[1.5px] text-[#e87524]">
                      Enquire about service
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-[#f4f5f6] py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-12">
          <div className="relative min-h-[420px] overflow-hidden bg-[#e1e5e8] sm:min-h-[550px]">
            <Image
              src="/images/hero-technician.jpg"
              alt="Maintenance professional carrying out property maintenance work"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#10243b]/45 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
              <div className="max-w-[380px] border-l-[3px] border-[#e87524] pl-5">
                <div className="text-[10px] font-bold uppercase tracking-[2.5px] text-white/80">
                  The CoolFix approach
                </div>
                <div className="mt-3 text-[25px] font-semibold leading-tight text-white sm:text-[30px]">
                  Practical solutions for the places that matter.
                </div>
              </div>
            </div>
          </div>

          <div className="py-3 lg:py-8">
            <div className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2.5px] text-[#e87524]">
              <span className="h-[2px] w-8 bg-[#e87524]" />
              About CoolFix
            </div>

            <h2 className="max-w-[600px] text-[39px] font-bold leading-[1.08] tracking-[-1.8px] text-[#10243b] sm:text-[53px]">
              Looking after your property should be
              <span className="text-[#89939d]"> simple.</span>
            </h2>

            <p className="mt-7 max-w-[540px] text-[14px] leading-8 text-[#65717d]">
              Property maintenance involves many different tasks. From routine
              repairs to unexpected problems, having a clear point of contact
              helps make the process easier.
            </p>

            <p className="mt-4 max-w-[540px] text-[14px] leading-8 text-[#65717d]">
              CoolFix brings a range of home and commercial maintenance services
              together, making it straightforward to explain what needs
              attention and request a quotation.
            </p>

            <div className="mt-10 border-t border-[#dce1e5]">
              {[
                [
                  "01",
                  "Straightforward communication",
                  "A clear way to explain your maintenance requirements.",
                ],
                [
                  "02",
                  "Residential & commercial",
                  "Enquiries for homes, offices and business premises.",
                ],
                [
                  "03",
                  "A range of services",
                  "One point of contact for different property needs.",
                ],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="grid grid-cols-[35px_1fr] gap-4 border-b border-[#dce1e5] py-5"
                >
                  <span className="pt-1 text-[11px] font-bold text-[#e87524]">
                    {number}
                  </span>
                  <div>
                    <h3 className="text-[14px] font-bold text-[#10243b]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-6 text-[#74808b]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 bg-[#10243b] px-7 py-4 text-[12px] font-bold text-white transition hover:bg-[#e87524]"
            >
              Discuss your requirements
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="steps" className="bg-[#10243b] py-24 text-white sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_400px] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2.5px] text-[#f29a56]">
                <span className="h-[2px] w-8 bg-[#e87524]" />A simple process
              </div>

              <h2 className="max-w-[650px] text-[39px] font-bold leading-[1.08] tracking-[-1.8px] sm:text-[54px]">
                From enquiry to
                <span className="block font-medium text-[#aebbc8]">
                  a clearer next step.
                </span>
              </h2>
            </div>

            <p className="max-w-[390px] text-[14px] leading-7 text-[#c0cbd5]">
              Getting maintenance arranged should be straightforward. Tell us
              what needs attention and we&apos;ll help you take the next step.
            </p>
          </div>

          <div className="grid border-t border-white/20 md:grid-cols-3">
            {siteConfig.steps.map((step, index) => (
              <div
                key={step.title}
                className={`group border-b border-white/20 py-9 md:border-b-0 md:py-10 ${
                  index !== 0
                    ? "md:border-l md:pl-9 lg:pl-12"
                    : "md:pr-9 lg:pr-12"
                }`}
              >
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-[58px] font-light leading-none tracking-[-3px] text-[#f29a56]">
                    0{index + 1}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center border border-white/25 text-white/70 transition group-hover:border-[#e87524] group-hover:bg-[#e87524] group-hover:text-white">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

                <h3 className="text-[21px] font-bold tracking-[-0.4px] text-white">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-[310px] text-[13px] leading-7 text-[#b8c3ce]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section className="bg-[#f4f6f8] py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2.5px] text-[#e87524]">
                <span className="h-[2px] w-8 bg-[#e87524]" />
                Who we work with
              </div>

              <h2 className="max-w-[650px] text-[39px] font-bold leading-[1.08] tracking-[-1.8px] text-[#10243b] sm:text-[54px]">
                Maintenance for
                <span className="block font-medium text-[#718092]">
                  the spaces that matter.
                </span>
              </h2>
            </div>

            <p className="max-w-[390px] text-[14px] leading-7 text-[#586675]">
              From everyday home repairs to commercial property maintenance,
              tell us what your space needs and we&apos;ll help arrange the next
              step.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="group relative flex min-h-[390px] flex-col justify-end overflow-hidden bg-[#10243b] p-8 sm:min-h-[450px] sm:p-10">
              <Image
                src="/images/hero-technician.jpg"
                alt="Technician providing residential property maintenance"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081522]/95 via-[#10243b]/35 to-transparent" />

              <div className="relative z-10 max-w-[460px]">
                <div className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[2.5px] text-[#f5a56c]">
                  <span className="h-[2px] w-7 bg-[#e87524]" />
                  Residential
                </div>

                <h3 className="text-[30px] font-bold tracking-[-0.8px] text-white sm:text-[36px]">
                  Homes & apartments
                </h3>

                <p className="mt-4 max-w-[390px] text-[13px] leading-7 text-white/80">
                  Maintenance enquiries for apartments, villas and residential
                  properties across Dubai.
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-3 border-b border-white/60 pb-2 text-[12px] font-bold text-white transition-colors hover:border-[#f5a56c] hover:text-[#f5a56c]"
                >
                  Make an enquiry <ArrowRight size={15} />
                </a>
              </div>
            </div>

            <div className="group relative flex min-h-[390px] flex-col justify-end overflow-hidden bg-[#10243b] p-8 sm:min-h-[450px] sm:p-10">
              <Image
                src="/images/contracts.jpg.jpg"
                alt="Commercial property maintenance services"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081522]/95 via-[#10243b]/35 to-transparent" />

              <div className="relative z-10 max-w-[460px]">
                <div className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[2.5px] text-[#f5a56c]">
                  <span className="h-[2px] w-7 bg-[#e87524]" />
                  Commercial
                </div>

                <h3 className="text-[30px] font-bold tracking-[-0.8px] text-white sm:text-[36px]">
                  Offices & business spaces
                </h3>

                <p className="mt-4 max-w-[390px] text-[13px] leading-7 text-white/80">
                  Maintenance enquiries for offices, shops and other commercial
                  properties.
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-3 border-b border-white/60 pb-2 text-[12px] font-bold text-white transition-colors hover:border-[#f5a56c] hover:text-[#f5a56c]"
                >
                  Make an enquiry <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section
        id="areas"
        className="border-y border-[#e7eaed] bg-[#f5f6f7] py-16"
      >
        <div className="mx-auto max-w-[1380px] px-5 text-center sm:px-8 lg:px-12">
          <div className="mb-4 text-[11px] font-bold uppercase tracking-[2.5px] text-[#e87524]">
            Areas of service
          </div>
          <h2 className="text-[30px] font-semibold tracking-[-1px] text-[#10243b] sm:text-[38px]">
            Serving properties across Dubai.
          </h2>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {siteConfig.areas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center border border-[#d9dfe4] bg-white px-5 py-3 text-[12px] font-semibold tracking-wide text-[#394653]"
              >
                <MapPin size={14} className="mr-2 text-[#e87524]" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1380px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-12">
          <div>
            <div className="mb-5 text-[11px] font-bold uppercase tracking-[2.5px] text-[#e87524]">
              Common questions
            </div>
            <h2 className="text-[38px] font-semibold leading-tight tracking-[-1.5px] text-[#10243b] sm:text-[46px]">
              A few things you might want to know.
            </h2>
            <p className="mt-6 text-[14px] leading-7 text-[#74808b]">
              Have another question? Send us a message and tell us what you need
              help with.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-3 text-[13px] font-bold text-[#10243b]"
            >
              Contact our team <ArrowRight size={16} />
            </a>
          </div>

          <div className="border-t border-[#e5e8eb]">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border-b border-[#e5e8eb] py-6"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-[15px] font-semibold text-[#172b40]">
                  {faq.question}
                  <ChevronDown
                    size={19}
                    className="shrink-0 text-[#e87524] transition group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-[620px] pt-4 text-[13px] leading-7 text-[#74808b]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#f2f4f6] py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-12">
          <div>
            <div className="mb-5 text-[11px] font-bold uppercase tracking-[2.5px] text-[#e87524]">
              Get in touch
            </div>
            <h2 className="text-[39px] font-semibold leading-[1.12] tracking-[-1.5px] text-[#10243b] sm:text-[49px]">
              {siteConfig.contact.heading}
            </h2>
            <p className="mt-7 max-w-[430px] text-[14px] leading-8 text-[#687581]">
              {siteConfig.contact.description}
            </p>

            <div className="mt-12 space-y-7 border-t border-[#dce1e5] pt-8">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-4"
              >
                <div className="flex h-11 w-11 items-center justify-center bg-white text-[#e87524]">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#87919b]">
                    Call us
                  </div>
                  <div className="mt-1 text-[14px] font-semibold text-[#10243b]">
                    {siteConfig.phone}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-4"
              >
                <div className="flex h-11 w-11 items-center justify-center bg-white text-[#e87524]">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#87919b]">
                    Email
                  </div>
                  <div className="mt-1 text-[14px] font-semibold text-[#10243b]">
                    {siteConfig.email}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-white text-[#e87524]">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#87919b]">
                    Location
                  </div>
                  <div className="mt-1 text-[14px] font-semibold text-[#10243b]">
                    {siteConfig.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={sendQuote}
            className="bg-white p-6 shadow-[0_15px_50px_rgba(16,36,59,0.06)] sm:p-10"
          >
            <h3 className="text-[23px] font-semibold tracking-[-0.5px] text-[#10243b]">
              Send an enquiry
            </h3>
            <p className="mt-2 text-[12px] leading-6 text-[#87919b]">
              Complete the details below. Your enquiry will open in WhatsApp.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="text-[12px] font-semibold text-[#394653]">
                Your name *
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  className="mt-2 h-[49px] w-full border border-[#dce1e5] bg-white px-4 text-[13px] font-normal outline-none transition focus:border-[#e87524]"
                />
              </label>

              <label className="text-[12px] font-semibold text-[#394653]">
                Phone number *
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="+971"
                  className="mt-2 h-[49px] w-full border border-[#dce1e5] bg-white px-4 text-[13px] font-normal outline-none transition focus:border-[#e87524]"
                />
              </label>

              <label className="text-[12px] font-semibold text-[#394653]">
                Property area *
                <input
                  required
                  name="area"
                  type="text"
                  placeholder="e.g. Dubai Marina"
                  className="mt-2 h-[49px] w-full border border-[#dce1e5] bg-white px-4 text-[13px] font-normal outline-none transition focus:border-[#e87524]"
                />
              </label>

              <label className="text-[12px] font-semibold text-[#394653]">
                Service required *
                <select
                  required
                  name="service"
                  value={siteConfig.services[activeService]?.name || ""}
                  onChange={(event) => {
                    const index = siteConfig.services.findIndex(
                      (item) => item.name === event.target.value,
                    );
                    if (index >= 0) setActiveService(index);
                  }}
                  className="mt-2 h-[49px] w-full border border-[#dce1e5] bg-white px-4 text-[13px] font-normal outline-none transition focus:border-[#e87524]"
                >
                  {siteConfig.services.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="mt-5 block text-[12px] font-semibold text-[#394653]">
              Tell us more about the issue
              <textarea
                name="details"
                rows={4}
                placeholder="Describe the work you need..."
                className="mt-2 w-full resize-y border border-[#dce1e5] bg-white px-4 py-3 text-[13px] font-normal outline-none transition focus:border-[#e87524]"
              />
            </label>

            <button
              type="submit"
              className="mt-6 flex h-[54px] w-full items-center justify-center gap-3 bg-[#e87524] text-[13px] font-bold text-white transition hover:bg-[#c95d13]"
            >
              {siteConfig.contact.buttonText}
              <ArrowRight size={17} />
            </button>

            <p className="mt-4 text-center text-[10px] leading-5 text-[#98a1aa]">
              This form opens WhatsApp with your enquiry details. You will
              review and send the message there.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b1b2b] text-white">
        <div className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-center">
            <div>
              <div className="text-[21px] font-bold tracking-[-0.5px]">
                {siteConfig.companyName}
              </div>
              <p className="mt-2 text-[12px] text-[#aab6c1]">
                {siteConfig.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-7 gap-y-3 text-[12px] font-medium text-[#d2d9df]">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-[#f29a56]"
                >
                  {item.label}
                </a>
              ))}
              <a href="#contact" className="transition hover:text-[#f29a56]">
                Contact
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-7 text-[11px] text-[#9aa8b5] sm:flex-row">
            <p>© 2026 {siteConfig.companyName}. All rights</p>
            <a href="#" className="transition hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#20b85a] text-white shadow-xl transition hover:scale-105 sm:bottom-7 sm:right-7"
      >
        <MessageCircle size={25} />
      </a>
    </main>
  );
}
