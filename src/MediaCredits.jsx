import React from "react";

const sources = [
  {
    title: "Basketball · Dribbling",
    use: "Hero loop and poster, all-court basketball and six-pack photos",
    provider: "Mixkit",
    url: "https://mixkit.co/free-stock-video/basketball-player-dribbling-ball-744/",
    preview: "basketball-poster.webp",
  },
  {
    title: "Basketball · One-on-one practice",
    use: "Shop by Sport loop, Courtside film and both posters",
    provider: "Mixkit",
    url: "https://mixkit.co/free-stock-video/basketball-players-practicing-2287/",
    preview: "practice-poster.webp",
  },
  {
    title: "Soccer · Penalty kick",
    use: "Hero and collection loop, poster and match ball photos",
    provider: "Mixkit",
    url: "https://mixkit.co/free-stock-video/close-shot-of-a-soccer-player-shooting-a-penalty-43494/",
    preview: "soccer-poster.webp",
  },
  {
    title: "Strength · Bench press",
    use: "Hero and collection loop, poster and training plate photos",
    provider: "Mixkit",
    url: "https://mixkit.co/free-stock-video/man-lifting-weights-in-the-gym-100544/",
    preview: "strength-poster.webp",
  },
  {
    title: "Indoor basketball",
    provider: "Unsplash",
    url: "https://images.unsplash.com/photo-1519861531473-9200262188bf",
    preview: "indoor-ball-front.webp",
  },
  {
    title: "Training soccer ball",
    provider: "Unsplash",
    url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
    preview: "training-ball-front.webp",
  },
  {
    title: "Training cones",
    provider: "SKLZ",
    url: "https://sklz.com/products/agility-cones-0127",
    preview: "cones-front.webp",
  },
  {
    title: "Resistance bands",
    provider: "SKLZ",
    url: "https://sklz.com/products/activation-bands",
    preview: "bands-front.webp",
  },
  {
    title: "Medicine ball",
    provider: "ProsourceFit",
    url: "https://www.prosourcefit.com/products/rubber-medicine-ball",
    preview: "medicine-front.webp",
  },
];

export function MediaCredits() {
  return (
    <div className="credits">
      {sources.map(({ title, provider, use, url, preview }) => (
        <a href={url} key={url} target="_blank" rel="noreferrer">
          <img src={"./media/" + preview} width="76" height="56" alt="" />
          <span>
            <strong>{title}</strong>
            <small>{use || "Product photo and detail crop"}</small>
            <u>{provider} ↗</u>
          </span>
        </a>
      ))}
      <p>The Fieldwork logo and interface icons were drawn for this demo.</p>
    </div>
  );
}
