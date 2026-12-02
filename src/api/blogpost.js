export default async function haalblogpostsop() {
  const antwoord = await fetch("/api/BlogPost");
  const jsonlijstje = await antwoord.json();

  return jsonlijstje;
}

export async function haalblogpostById(id) {
  return await fetch(`/api/BlogPost/${id}`);
}

export async function maakBlogpost(titel, inhoud, publicatiedatum) {
  return await fetch(`/api/BlogPost`, {
    method: "Post",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titel: titel,
      inhoud: inhoud,
      publicatieDatum: publicatiedatum,
    }),
  });
}
