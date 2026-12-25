import type { Metadata } from "next";
import { hasLocalPilates, pageMetadata } from "@/lib/seo";
import { WebsiteJsonLd } from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { getClassLevels, getSocial, getSiteSettings } from "@/data";
import Breaks from "@/components/Breaks";
import FinalCta from "@/components/FinalCta";
import SocialGrid from "@/components/SocialGrid";
import FirstClassOffer from "@/components/FirstClassOffer";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return pageMetadata("/", {
    title: settings.seoTitle,
    description: settings.seoDescription,
    image: settings.images.homeHero,
  });
}

export default async function HomePage() {
  const [social, settings, classLevels] = await Promise.all([
    getSocial(),
    getSiteSettings(),
    getClassLevels(),
  ]);
  const { copy, images } = settings;
  const home = copy.home;
  return (
    <>
      <WebsiteJsonLd />
      <section className="hero">
        <div className="hero-media">
          <Image
            src={images.homeHero.src}
            alt={images.homeHero.alt}
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero-inner">
          <span className="eyebrow">
            {home.eyebrow && !hasLocalPilates(home.eyebrow) ? home.eyebrow : "Pilates that feels good."}
          </span>
          <h1>
            <Breaks text={home.headline} />
          </h1>
          <p className="lead sub">{home.sub}</p>
          <Link href="/schedule" className="btn btn-fill">
            {home.cta}
          </Link>
        </div>
      </section>

      <section className="section on-sage">
        <div className="wrap">
          <div className="split belong-split">
            <div className="belong-intro">
              <span className="eyebrow">{home.belongEyebrow}</span>
              <h2>{home.belongHeadline}</h2>
            </div>
            <div className="ph belong-photo">
              <Image
                src={images.belong.src}
                alt={images.belong.alt}
                width={720}
                height={540}
              />
            </div>
            <div className="belong-body">
              <p className="lead">{home.belongLead1}</p>
              <p className="lead">{home.belongLead2}</p>
              <p className="sig">{home.belongSig}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="classes" className="section on-white">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{home.classesEyebrow}</span>
            <h2>{home.classesHeadline}</h2>
          </div>
          <p className="class-note">{home.classesNote}</p>
          <div className="class-list">
            {classLevels.map((c) => (
              <div className="class-row class-card" key={c.slug}>
                <h3 className="class-card__title">{c.name}</h3>
                <p>{c.blurb}</p>
                <Link href="/schedule">Book →</Link>
              </div>
            ))}
          </div>
          <p className="helper">{home.classesHelper}</p>
        </div>
      </section>

      <FirstClassOffer settings={settings} />

      <section id="lately" className="section">
        <div className="wrap">
          <div className="social-head">
            <div>
              <h2>{home.socialHeadline}</h2>
              <p className="social-subtitle">{home.socialNote}</p>
            </div>
            <a href={settings.instagramUrl} className="btn btn-fill" target="_blank" rel="noreferrer">
              Follow {settings.instagram}
            </a>
          </div>
          <SocialGrid items={social.slice(0, 5)} profileUrl={settings.instagramUrl} />
        </div>
      </section>

      <FinalCta settings={settings} />
    </>
  );
}
