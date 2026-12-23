// For posts with `sponsored: true` in frontmatter, mark every outbound link rel="sponsored noopener"
// (Google's required qualifier for paid links). Internal links are left untouched.
export default function rehypeSponsoredLinks() {
  return (tree, file) => {
    if (!file.data?.astro?.frontmatter?.sponsored) return;
    const visit = (node) => {
      if (node.type === "element" && node.tagName === "a") {
        const href = String(node.properties?.href || "");
        if (/^https?:\/\//i.test(href)) node.properties.rel = ["sponsored", "noopener"];
      }
      (node.children || []).forEach(visit);
    };
    visit(tree);
  };
}
