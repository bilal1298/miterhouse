// Inserts the in-article AdSense unit mid-way through a post (before the middle H2),
// so the "in-content" ad is actually in the content. Posts with fewer than 3 H2s get none.
import { siteConfig } from "../site.config.ts";

const h = (tagName, properties = {}, children = []) => ({ type: "element", tagName, properties, children });

export default function rehypeInContentAd() {
  const { publisherId, slots } = siteConfig.adsense;
  const active = publisherId && !publisherId.includes("XXXX") && slots.inArticle && !slots.inArticle.includes("XXXX");

  return (tree) => {
    if (!active) return;
    const h2Indexes = tree.children
      .map((node, i) => (node.type === "element" && node.tagName === "h2" ? i : -1))
      .filter((i) => i !== -1);
    if (h2Indexes.length < 3) return;

    const at = h2Indexes[Math.floor(h2Indexes.length / 2)];
    const ad = h("div", { className: ["adslot", "adslot--inArticle"] }, [
      h("span", { className: ["ad-label"] }, [{ type: "text", value: "Advertisement" }]),
      h("ins", {
        className: ["adsbygoogle"],
        style: "display:block;text-align:center;",
        dataAdClient: publisherId,
        dataAdSlot: slots.inArticle,
        dataAdLayout: "in-article",
        dataAdFormat: "fluid",
      }),
      h("script", {}, [{ type: "text", value: "(adsbygoogle = window.adsbygoogle || []).push({});" }]),
    ]);
    tree.children.splice(at, 0, ad);
  };
}
