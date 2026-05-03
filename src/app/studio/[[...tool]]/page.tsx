"use client";

/**
 * Sanity Studio embedded at /studio
 * Protect with auth middleware in production.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
