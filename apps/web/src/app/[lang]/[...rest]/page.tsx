import { notFound } from "next/navigation";

/** Toute adresse inconnue sous /fr ou /en affiche la page 404 traduite, dans la mise en page du site. */
export default function CatchAll() {
  notFound();
}
