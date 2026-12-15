import { createTranslator } from "next-intl";
import { renderToStaticMarkup } from "react-dom/server";
import { generateStaticParams } from "@/app/[locale]/[channel]/page";
import ChannelPage from "@/components/features/channels/ChannelPage";
import ChannelsSection from "@/components/features/channels/ChannelsSection";
import { channels } from "@/config/channels";
import type { Channel } from "@/features/channels/catalog";
import es from "@/messages/es.json";

jest.mock("../../i18n/navigation", () => ({ Link: "a" }));
jest.mock("../../config/channels", () => ({ channels: [] }));
jest.mock("next-intl/server", () => ({
  getTranslations: async () =>
    createTranslator({ locale: "es", messages: es, namespace: "channels" }),
}));

it("omits the section and routes when the catalog is empty", async () => {
  expect(await ChannelsSection()).toBeNull();
  expect(generateStaticParams()).toEqual([]);
});

it("renders a third channel from data alone, without artwork or a video", async () => {
  const actual = jest.requireActual<typeof import("@/config/channels")>(
    "../../config/channels",
  );
  const example: Channel = {
    ...actual.channels[0],
    slug: "example",
    name: "Example",
    image: undefined,
    featured: undefined,
    profiles: [{ label: "Example profile", href: "https://example.org/" }],
    actions: [{ label: "suggest", href: "https://example.org/suggest" }],
  };
  channels.push(...actual.channels, example);
  try {
    expect(generateStaticParams()).toEqual(
      expect.arrayContaining([
        { locale: "es", channel: "example" },
        { locale: "en", channel: "example" },
      ]),
    );
    const section = await ChannelsSection();
    expect(renderToStaticMarkup(section)).toContain('href="/example"');
    const html = renderToStaticMarkup(await ChannelPage({ channel: example }));
    expect(html).toContain("¿Por qué empecé Example?");
    expect(html).toContain("Example profile");
    expect(html).toContain('href="https://example.org/suggest"');
    expect(html).not.toMatch(/instagram\.com|<img|<iframe/);
  } finally {
    channels.length = 0;
  }
});
