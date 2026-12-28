import type { Metadata } from "next";

import SunHome from "@/app/components/SunHome";
import { getLatestVersionInfo } from "@/app/lib/getLatestVersionInfo";
import { absoluteUrl, sameAs, siteConfig } from "@/app/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
    alternates: {
        canonical: "/",
        types: {
            "text/markdown": "/index.md",
        },
    },
};

export default async function Home() {
    const latestVersion = await getLatestVersionInfo();
    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${siteConfig.url}/#website`,
            name: siteConfig.name,
            alternateName: siteConfig.alternateName,
            url: siteConfig.url,
            inLanguage: "en-US",
            description: siteConfig.description,
            sameAs,
            publisher: {
                "@type": "Person",
                name: siteConfig.author.name,
                url: siteConfig.author.url,
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "@id": `${siteConfig.url}/#software`,
            name: siteConfig.name,
            alternateName: siteConfig.alternateName,
            applicationCategory: "GameApplication",
            applicationSubCategory: "VALORANT strategy planner",
            operatingSystem: latestVersion.platforms.linux ? "Windows, Linux, Web" : "Windows, Web",
            url: siteConfig.url,
            image: absoluteUrl(siteConfig.ogImage.url),
            screenshot: absoluteUrl("/board-preview.png"),
            description: siteConfig.description,
            softwareVersion: latestVersion.version,
            downloadUrl: latestVersion.platforms.windows.url,
            installUrl: latestVersion.platforms.windows.secondaryUrl,
            codeRepository: siteConfig.repository,
            license: siteConfig.license,
            isAccessibleForFree: true,
            offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
            },
            creator: {
                "@type": "Person",
                name: siteConfig.author.name,
                url: siteConfig.author.url,
                sameAs: [siteConfig.social.creatorX],
            },
            sameAs,
            brand: {
                "@type": "Brand",
                name: siteConfig.name,
                alternateName: siteConfig.alternateName,
                url: siteConfig.url,
                sameAs: [siteConfig.social.github, siteConfig.social.x],
            },
            featureList: [
                "Draw tactics and annotations on VALORANT maps",
                "Plan lineups with notes, images, and video references",
                "Review callouts, spawn barriers, ult orbs, and map landmarks",
                "Create team strategy sequences and timing notes",
                "Save, load, and organize strategies locally in the Windows app, with no account",
                "Sign in to sync cloud strategies across computers and the web version",
                "Plan live with teammates: shared cursors and merged edits",
                "Watch VALORANT replays on the map and capture moments as strategy pages (Windows app)",
                "Export strategy pages as an MP4 video",
                "Share strategy codes and links with teammates",
                "Use a free and open-source Valoplant alternative",
            ],
        },
    ];

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                }}
            />
            <SunHome versionInfo={latestVersion} />
        </>
    );
}
