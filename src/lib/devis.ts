import { z } from "zod";
import { chantierSchema } from "./estimation";

export const messageDevisSchema = z.string().trim().max(1000);
export function assemblerMessageDevis(ville: string, message: string) {
  return [ville.trim() && `Commune / secteur : ${ville.trim()}`, message.trim() && `Description du projet : ${message.trim()}`].filter(Boolean).join("\n\n");
}

const photoSchema = z.object({
  filename: z.string().trim().min(1).max(200).refine((name) => !/[\\/\\\\]/.test(name), "Nom de fichier invalide."),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  size: z.number().int().positive().max(5 * 1024 * 1024),
  contentBase64: z.string().min(1).max(7_000_000),
});

export const devisSchema = z.object({
  id: z.string().uuid(),
  nom: z.string().trim().min(1, "Indiquez votre nom.").max(100).default("Client"),
  email: z.string().trim().max(255).default("").refine((v) => v === "" || /^\\S+@\\S+\\.\\S+$/.test(v), "Indiquez une adresse e-mail valide"),
  telephone: z.string().trim().min(10, "Indiquez un numéro de téléphone valide").max(30).refine((v) => { const n = v.replace(/\\D/g, "").length; return n >= 10 && n <= 15; }, "Indiquez un numéro de téléphone valide"),
  message: messageDevisSchema.default(""),
  prestations: z.array(z.string()).min(1, "Sélectionnez au moins une prestation.").max(10),
  prestationConfirmee: z.string().trim().max(200).default(""),
  website: z.string().max(200).default(""),
  caracteristiques: chantierSchema.default({}),
  photos: z.array(photoSchema).max(10).default([]).refine((photos) => photos.reduce((total, photo) => total + photo.size, 0) <= 15_000_000, "Les photos dépassent 15 Mo au total."),
});

export type DevisPayload = z.infer<typeof devisSchema>;
