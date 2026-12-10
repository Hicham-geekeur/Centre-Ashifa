import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ChefHat,
  Package,
  Truck,
  Boxes,
  Footprints,
  Users,
  HeartHandshake,
  EyeOff,
  ClipboardList,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import { ServiceHero } from "@/components/services/ServiceHero";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { RibCard } from "@/components/maraudes/RibCard";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Ashifa Maraudes — Solidarité, entraide et dignité",
  description:
    "Ashifa Maraudes : maraudes et distribution de repas aux personnes sans-abri et aux étudiants en précarité à Strasbourg et ses environs. Devenez bénévole ou soutenez le projet.",
  openGraph: {
    title: "Ashifa Maraudes | Centre Ashifa",
    description:
      "Maraudes et distribution de repas à Strasbourg. Bénévolat, dons matériels et soutien financier.",
  },
};

const poles = [
  { icon: ChefHat, title: "Préparation des repas" },
  { icon: Package, title: "Conditionnement" },
  { icon: Truck, title: "Logistique" },
  { icon: Boxes, title: "Organisation des stocks" },
  { icon: Footprints, title: "Équipes de terrain" },
  { icon: Users, title: "Coordination des bénévoles" },
];

const principes = [
  "Respect de la personne",
  "Discrétion",
  "Confidentialité",
  "Travail en équipe",
  "Prudence sur le terrain",
  "Préservation de la dignité des bénéficiaires",
];

const besoinsMateriels = [
  "Équipements de cuisine",
  "Denrées alimentaires",
  "Bouteilles d'eau",
  "Produits d'hygiène",
  "Vêtements chauds",
  "Chaussettes",
  "Couvertures",
  "Équipements pour les équipes de terrain",
];

function Photo({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl shadow-sm ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}

export default function MaraudesPage() {
  return (
    <>
      <ServiceHero
        iconName="HandHeart"
        badge="Nouvelle branche de l'association"
        title="Ashifa Maraudes"
        subtitle="Solidarité, entraide et dignité : aller à la rencontre des personnes en situation de précarité à Strasbourg et ses environs."
      />

      {/* Présentation */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <AnimatedSection className="lg:col-span-3">
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                L&apos;association Ashifa développe une nouvelle branche dédiée
                aux maraudes et à l&apos;accompagnement des personnes en
                situation de précarité dans le secteur de Strasbourg et ses
                environs.
              </p>
              <p>
                À travers ce projet, notre volonté est simple : aller à la
                rencontre de celles et ceux qui traversent des situations
                difficiles, qu&apos;il s&apos;agisse de personnes sans-abri,
                d&apos;étudiants en situation de précarité ou, plus largement,
                de personnes ayant ponctuellement besoin d&apos;une aide
                matérielle ou humaine.
              </p>
              <p>
                Notre action ne se limite pas à la distribution de repas. Nous
                souhaitons construire une démarche régulière, structurée et
                respectueuse, fondée sur l&apos;écoute, la dignité et la
                proximité.
              </p>
              <p>
                Concrètement, les maraudes pourront comprendre la distribution
                de repas chauds, de boissons, de produits d&apos;hygiène, de
                vêtements, de couvertures et de biens de première nécessité.
                Elles permettront également d&apos;identifier certains besoins
                récurrents et, lorsque cela est nécessaire, d&apos;orienter les
                personnes rencontrées vers les structures ou services
                compétents.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="lg:col-span-2">
            <Photo
              src="/images/maraudes/sacs-repas.jpg"
              alt="Bénévoles préparant des sacs de repas sous un barnum"
              className="aspect-[4/5]"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Bandeau photo */}
      <section className="relative h-[340px] sm:h-[420px] overflow-hidden">
        <Image
          src="/images/maraudes/preparation-repas.jpg"
          alt="Bénévoles gantés conditionnant des repas chauds"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="relative z-10 flex h-full items-end">
          <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
            <p className="max-w-2xl text-2xl font-semibold leading-snug text-white sm:text-3xl">
              Aller à la rencontre de celles et ceux qui traversent des
              situations difficiles.
            </p>
          </div>
        </div>
      </section>

      {/* Pôles */}
      <section className="py-20 bg-accent/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl">
              Un projet organisé en pôles complémentaires
            </h2>
          </AnimatedSection>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {poles.map(({ icon: Icon, title }) => (
              <AnimatedSection key={title}>
                <div className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-sm border border-border/50">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{title}</h3>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Principes */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <HeartHandshake className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">
                Des maraudes régulières, des bénévoles formés
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Ashifa souhaite mettre en place des maraudes régulières,
                organisées autour d&apos;équipes de bénévoles formées aux
                principes essentiels du projet :
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {principes.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="h-full rounded-2xl border border-primary/20 bg-primary/5 p-8">
                <EyeOff className="h-6 w-6 text-primary" />
                <p className="mt-4 text-lg font-semibold">
                  La personne aidée ne doit jamais devenir un outil de
                  communication.
                </p>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Nos actions pourront être présentées afin d&apos;informer les
                  donateurs et partenaires, mais toujours dans le respect de la
                  vie privée et de la dignité des personnes rencontrées.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Bénévoles */}
      <section className="py-20 bg-accent/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <AnimatedSection className="lg:col-span-2 order-last lg:order-first">
            <Photo
              src="/images/maraudes/benevoles.jpg"
              alt="Équipe de bénévoles de dos, en t-shirts « Volunteer », servant des repas"
              className="aspect-[4/5]"
            />
          </AnimatedSection>
          <AnimatedSection className="lg:col-span-3">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Un projet porté par les bénévoles
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Ce projet ne pourrait pas exister sans l&apos;engagement de
                femmes et d&apos;hommes souhaitant donner un peu de leur temps.
              </p>
              <p>
                Il existe différentes manières de participer : cuisiner,
                préparer et conditionner les repas, aider à la logistique,
                conduire, participer aux maraudes, gérer les stocks ou encore
                apporter des compétences particulières utiles au projet.
              </p>
              <p>
                Chacun peut contribuer selon ses disponibilités et ses
                capacités. Il n&apos;est pas nécessaire de pouvoir participer à
                toutes les maraudes pour rejoindre l&apos;équipe.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Dons matériels + transparence */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="mb-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Photo
                src="/images/maraudes/cuisine.jpg"
                alt="Marmites sur le feu pour la préparation des repas chauds"
                className="aspect-[4/3] sm:aspect-[3/4]"
              />
              <Photo
                src="/images/maraudes/tri-denrees.jpg"
                alt="Mains gantées triant des denrées et des conserves"
                className="aspect-[4/3] sm:aspect-[3/4]"
              />
              <Photo
                src="/images/maraudes/vetements.jpg"
                alt="Pile de vêtements chauds collectés"
                className="aspect-[4/3] sm:aspect-[3/4]"
              />
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <h2 className="text-3xl font-bold tracking-tight">
                Les dons matériels
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Afin de développer l&apos;action dans de bonnes conditions,
                l&apos;association peut également avoir besoin de matériel
                professionnel ou semi-professionnel pour la préparation, le
                conditionnement et la distribution des repas, ainsi que de
                produits de première nécessité. Selon les périodes, les besoins
                peuvent concerner notamment :
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {besoinsMateriels.map((b) => (
                  <li
                    key={b}
                    className="rounded-full border border-border bg-white px-3 py-1 text-sm"
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-foreground">
                Les besoins seront régulièrement communiqués afin d&apos;éviter
                les dons inutiles et de privilégier ce qui est réellement
                nécessaire.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <ClipboardList className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">
                Une organisation transparente
              </h2>
              <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Les dons et dépenses affectés au projet feront l&apos;objet
                  d&apos;un suivi. Les quantités distribuées, les besoins
                  observés et les actions réalisées seront également recensés
                  afin d&apos;améliorer progressivement le fonctionnement des
                  maraudes.
                </p>
                <p>
                  Notre objectif n&apos;est pas de multiplier les actions
                  ponctuelles, mais de développer un projet durable,
                  responsable et organisé.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Rejoindre / soutenir */}
      <section id="soutenir" className="py-20 bg-accent/30 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Rejoindre le projet
              </h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Vous souhaitez devenir bénévole, contribuer matériellement ou
                soutenir les maraudes Ashifa ? Contactez-nous afin de rejoindre
                l&apos;équipe ou connaître les besoins actuels du projet.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg">
                  <a href={`tel:${siteConfig.phone.primary}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    {siteConfig.phone.display}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">
                    <Mail className="mr-2 h-4 w-4" />
                    Nous écrire
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <RibCard />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Signature */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="text-xl font-medium leading-relaxed sm:text-2xl">
              Ensemble, nous pouvons apporter bien plus qu&apos;un repas : une
              présence, une écoute et un peu de dignité dans des moments parfois
              très difficiles.
            </p>
            <p className="mt-8 text-lg font-bold">Ashifa Maraudes</p>
            <p className="text-sm tracking-widest uppercase text-muted-foreground">
              Solidarité • Entraide • Dignité
            </p>
            <p className="mt-10 text-xs text-muted-foreground/70">
              Photos d&apos;illustration (Unsplash).
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
