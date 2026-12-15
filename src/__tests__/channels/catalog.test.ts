import { channels } from "@/config/channels";
import { publicChannels } from "@/features/channels/catalog";
import { localizedPath } from "@/i18n/paths";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

const third = {
  ...channels[0],
  name: "Example",
  slug: "example",
  order: 1,
  image: undefined,
  featured: undefined,
  profiles: [{ label: "Example", href: "https://example.org" }],
  actions: [],
} as const;

it("accepts an unpublished third project and orders visible entries without mutating the source", () => {
  const entries = [...channels, third];
  const result = publicChannels(entries);
  expect(result).toEqual([third, ...channels]);
  expect(entries.at(-1)).toBe(third);
  expect(localizedPath("en", `/${result[0].slug}`)).toBe("/en/example");
  expect(
    publicChannels([...entries.slice(0, -1), { ...third, visible: false }]),
  ).toEqual(channels);
});

it("allows no public channels", () => {
  expect(publicChannels([])).toEqual([]);
  expect(publicChannels([{ ...third, visible: false }])).toEqual([]);
});

it.each([
  "blog",
  "studio",
  "api",
  "api-test",
  "es",
  "en",
  "opengraph-image",
  "ABC",
  "a/b",
  "a.b",
  "",
])("rejects reserved or malformed slug %s", (slug) => {
  expect(() => publicChannels([{ ...third, slug }])).toThrow(/slug/);
});

it("rejects duplicate slugs even when hidden", () => {
  expect(() => publicChannels([third, { ...third, visible: false }])).toThrow(
    /example/,
  );
});

it.each([es.channels, en.channels])(
  "provides complete localized channel copy",
  (messages) => {
    for (const { copy, actions, featured } of channels) {
      expect(messages.projects[copy]).toEqual({
        subtitle: expect.any(String),
        summary: expect.any(String),
        intro: expect.any(String),
        story: expect.any(String),
        question: expect.any(String),
        invite: expect.any(String),
        seo: expect.any(String),
      });
      for (const { label } of actions)
        expect(messages.actions[label]).toBeTruthy();
      if (featured) {
        expect(messages.pieces[featured.title]).toBeTruthy();
        expect(messages.actions[featured.label]).toBeTruthy();
      }
    }
  },
);
