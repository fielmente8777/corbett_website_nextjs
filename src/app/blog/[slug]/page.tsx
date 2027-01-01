import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  return articles.find(article => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle(params);
  const url = "https://corbettthegrand.com/blog/" + article.slug;
  return { title: article.title, description: article.description, alternates: { canonical: url },
    openGraph: { type: "article", title: article.title, description: article.description, url,
      images: [{ url: "https://corbettthegrand.com" + article.image, alt: article.alt }] } };
}

export default async function BlogPage({ params }: Props) {
  const article = await getArticle(params);
  const destinations = {
    weddings: ["/weddings", "Weddings at Corbett The Grand", "Explore wedding venues and enquiry details"],
    corporate: ["/corporate-offsites", "Corporate offsites at Corbett The Grand", "See venues and request a corporate proposal"],
    "new-year": ["/accommodation", "Stay at Corbett The Grand", "See rooms and cottages and enquire about your dates"],
  };
  const [href, label, cta] = destinations[article.category as keyof typeof destinations];
  return <main className="bg-background text-primary">
    <article className="mx-auto max-w-4xl px-6 py-12 md:py-20">
      <Link className="text-secondary underline underline-offset-4" href={href}>{label}</Link>
      <h1 className="font-primary my-6 text-4xl leading-tight md:text-5xl">{article.title}</h1>
      <p className="mb-8 text-lg leading-8">{article.intro}</p>
      <Image src={article.image} alt={article.alt} width={1200} height={600} sizes="(max-width: 880px) 94vw, 850px" className="aspect-[2/1] w-full object-cover" />
      {article.sections.map(([heading, body]) => <section className="mt-9" key={heading}>
        <h2 className="font-primary mb-3 text-2xl">{heading}</h2><p className="text-base leading-8">{body}</p>
      </section>)}
      <div className="mt-10 border-t border-secondary pt-6">
        <Link className="font-semibold text-secondary underline" href={href}>{cta}</Link>
        {articles.filter(other => other.category === article.category && other.slug !== article.slug).map(other => <p className="mt-4" key={other.slug}><Link className="text-secondary underline" href={"/blog/" + other.slug}>{other.title}</Link></p>)}
      </div>
    </article>
  </main>;
}
