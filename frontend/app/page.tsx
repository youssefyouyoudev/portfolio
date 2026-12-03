import type { Metadata } from "next";
import { Home } from "@/components/consultancy/Home";
export const metadata: Metadata = { title: "YoussefYouyou | Independent Software & AI Consultancy", description: "Reliable websites, custom software and intelligent automation. Founder-led software consultancy in Morocco, available internationally.", alternates: { canonical: "/", languages: { en: "/", fr: "/fr", ar: "/ar", "x-default": "/" } } };
export default function Page() { return <Home/>; }
