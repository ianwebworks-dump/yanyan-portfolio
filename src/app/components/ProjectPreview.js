"use client";
import { useState } from "react";
import Image from "next/image";

const sizes = "(max-width: 760px) 100vw, (max-width: 1200px) 55vw, 650px";

export default function ProjectPreview({ project }) {
  const [failed, setFailed] = useState(false);
  const src = project.screenshotUrl
    ? "https://image.thum.io/get/width/1000/crop/750/noanimate/" + project.screenshotUrl
    : "/assets/" + project.image;
  if (failed) {
    return <div className="project-preview-fallback">
      <span>Website preview unavailable</span>
      <strong>{project.title}</strong>
      <span>{new URL(project.url).hostname}</span>
    </div>;
  }
  return <Image src={src} alt={project.title + " website or application preview"} fill sizes={sizes} onError={() => setFailed(true)}/>;
}
