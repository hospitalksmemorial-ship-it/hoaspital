"use client";

import { useMemo, useState } from "react";
import PageHero from "./PageHero";
import CTA from "./CTA";
import GalleryGrid from "./GalleryGrid";
import { useLanguage } from "./LanguageProvider";

/**
 * Bilingual filterable photo gallery with category tabs and lightbox support.
 */
export default function FilterablePhotoGrid({ photos, categories, hero }) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [activeCat, setActiveCat] = useState("all");

  const filtered = useMemo(() => {
    const list =
      activeCat === "all"
        ? photos
        : photos.filter((item) => item.category === activeCat);
    return list.map((item) => [
      item.src,
      isHi ? item.hiTitle : item.enTitle,
      isHi ? item.hiText : item.enText,
    ]);
  }, [activeCat, isHi, photos]);

  const counts = useMemo(() => {
    const map = { all: photos.length };
    for (const item of photos) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [photos]);

  return (
    <>
      <PageHero
        eyebrow={isHi ? hero.eyebrowHi : hero.eyebrowEn}
        title={isHi ? hero.titleHi : hero.titleEn}
        text={isHi ? hero.textHi : hero.textEn}
        image={hero.image}
      />
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "24px",
              alignItems: "center",
            }}
          >
            {categories.map((cat) => {
              const active = activeCat === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCat(cat.key)}
                  className={active ? "btn btn-primary" : "btn btn-outline"}
                  style={{ padding: "8px 16px", fontSize: "0.9rem" }}
                >
                  {isHi ? cat.hi : cat.en} ({counts[cat.key] || 0})
                </button>
              );
            })}
          </div>
          <GalleryGrid images={filtered} />
        </div>
      </section>
      <CTA />
    </>
  );
}
