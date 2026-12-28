import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LuDownload } from "react-icons/lu";

import Wordmark from "@/app/components/Wordmark";
import { ascent, siteConfig } from "@/app/seo";

const title = "Ascent A Execute – Free VALORANT Strategy";
const description =
    "Take A through Main with Jett, KAY/O, Sova, Omen, and Killjoy. See the smokes, entry routes, and flash timing, then edit the play in Icarus for Windows.";

export const metadata: Metadata = {
    title,
    description,
    alternates: {
        canonical: ascent.path,
        types: { "text/markdown": `${ascent.path}.md` },
    },
    openGraph: {
        type: "article",
        url: ascent.path,
        siteName: siteConfig.name,
        title,
        description,
        images: [ascent.image],
    },
    twitter: {
        card: "summary_large_image",
        site: "@icarusstrats",
        title,
        description,
        images: [ascent.image.url],
    },
};

const calls = [
    {
        title: "Clear A Main",
        body: "Send Sova’s Owl Drone ahead of Jett. KAY/O flashes the team out of the choke. If the drone spots a defender playing close, clear them together before committing the dash.",
    },
    {
        title: "Cut off Heaven and Tree",
        body: "Omen smokes Heaven and Tree as the drone reaches site. Wait for both smokes to bloom so Jett only has to fight the players on site.",
    },
    {
        title: "Dash on the second flash",
        body: "Jett throws a Cloudburst onto site and turns from KAY/O’s second flash. When the flash pops, she dashes into the smoke. KAY/O follows to trade while Sova brings the spike through Main.",
    },
];

export default function AscentExecute() {
    const { image } = ascent;
    return (
        <div className="mx-auto max-w-[1160px] px-6 pb-24">
            <header className="flex h-16 items-center justify-between">
                <Link href="/" aria-label="Icarus Strats home">
                    <Wordmark height={18} />
                </Link>
                <a className="icarus-button icarus-button-outline" href={siteConfig.webAppOrigin}>
                    Open in browser
                </a>
            </header>
            <main>
                <p className="callsign mt-12 sm:mt-20">VALORANT / Ascent / Attack</p>
                <h1 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
                    Ascent A execute
                </h1>
                <p className="mt-5 max-w-xl leading-7 text-zinc-400">
                    Five through A Main. Sova scouts ahead, Omen cuts off the crossfire,
                    and Jett goes in on KAY/O’s second flash. Killjoy watches the flank.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a
                        className="icarus-button icarus-button-primary icarus-button-lg"
                        href={`${ascent.path}.ica`}
                        download
                    >
                        <LuDownload aria-hidden /> Download play (.ica)
                    </a>
                    <p className="text-sm text-zinc-400">
                        Drag the file into your library in{" "}
                        <Link className="text-violet-300 hover:underline" href="/#download">Icarus for Windows</Link>.
                    </p>
                </div>
                <a href={image.url} className="mt-10 block" aria-label="View the Ascent strategy board at full size">
                    <Image
                        src={image.url}
                        width={image.width}
                        height={image.height}
                        alt={image.alt}
                        sizes="(max-width: 1160px) calc(100vw - 48px), 1112px"
                        priority
                        className="h-auto w-full rounded-2xl border border-white/10"
                    />
                </a>
                <h2 className="font-display mt-14 text-3xl font-bold">How to take A site</h2>
                <ol className="mt-8 grid gap-8 md:grid-cols-3">
                    {calls.map(({ title, body }, index) => (
                        <li key={title}>
                            <span className="font-label text-sm text-violet-300" aria-hidden>0{index + 1}</span>
                            <h3 className="font-display mt-2 text-xl font-bold">{title}</h3>
                            <p className="mt-3 leading-7 text-zinc-400">{body}</p>
                        </li>
                    ))}
                </ol>
                <section className="mt-14 border-t border-zinc-800 pt-10">
                    <h2 className="font-display text-3xl font-bold">Plan the post-plant</h2>
                    <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
                        Duplicate the page and mark a plant spot you can see from A Main.
                        Move Killjoy back to Main and{" "}
                        <Link href="/lineups" className="text-violet-300 hover:underline">save a Nanoswarm lineup</Link>{" "}
                        for that spot. Have a teammate play on site so you can swing together on the tap.
                    </p>
                    <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
                        Playing in a browser? Open the{" "}
                        <a href={siteConfig.webAppOrigin} className="text-violet-300 hover:underline">strategy board</a>{" "}
                        and choose Ascent on attack to draw your own version without signing in.
                        File imports require the Windows app.
                    </p>
                </section>
            </main>
        </div>
    );
}
