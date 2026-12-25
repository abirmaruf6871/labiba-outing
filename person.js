(() => {
  const PEOPLE = {
    labiba: "Labiba",
    muntahina: "Muntahina",
    larin: "Larin"
  };

  const host = window.location.hostname;
  const isLocal = host === "localhost" || host === "127.0.0.1";
  const params = new URLSearchParams(window.location.search);

  // Hostnames look like "<slug>-outing.vercel.app"; GitHub Pages paths like "/<slug>-outing/".
  const fromHost = (host.match(/^([a-z]+)-outing\./) || [])[1];
  const fromPath = (window.location.pathname.match(/^\/([a-z]+)-outing(\/|$)/) || [])[1];
  const fromQuery = isLocal ? params.get("for") : null;

  const slug = [fromQuery, fromHost, fromPath].find((s) => s && PEOPLE[s]) || "labiba";

  window.PERSON = {
    slug,
    name: PEOPLE[slug],
    apiBase: isLocal || host.endsWith(".vercel.app") ? "" : `https://${slug}-outing.vercel.app`
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".her-name").forEach((el) => {
      el.textContent = window.PERSON.name;
    });
  });
})();
