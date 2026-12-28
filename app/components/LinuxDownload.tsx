import type { VersionInfo } from "@/app/data/versionInfo";
import { palette } from "@/app/concepts/_shared/tokens";

export default function LinuxDownload({ versionInfo }: { versionInfo: VersionInfo }) {
    const linux = versionInfo.platforms.linux;
    if (!linux) return null;

    return (
        <p className="mt-5 text-center text-[13px]" style={{ color: palette.muted }}>
            On Linux?{" "}
            <a href={linux.url} className="underline underline-offset-4 hover:text-white">
                Download the AppImage
            </a>
            , allow it to run as a program, and open it.
        </p>
    );
}
