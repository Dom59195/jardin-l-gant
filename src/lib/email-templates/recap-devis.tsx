import React from "react";
import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
interface Props { nom?: string; prestations?: string[]; message?: string; estimation?: string; caracteristiques?: string }
const Email = ({ nom, prestations, message, estimation, caracteristiques }: Props) => <Html lang="fr" dir="ltr">
  <Head /><Preview>Votre demande de devis est enregistrée chez Blondel Jardin</Preview>
  <Body style={{ backgroundColor: "#ffffff", fontFamily: "Arial, sans-serif" }}>
    <Container style={{ padding: "28px 25px", maxWidth: "560px", color: "#0B2B1C" }}>
      <Text style={{ color: "#4F7854", fontWeight: 700 }}>Blondel Jardin</Text>
      <Heading style={{ fontSize: "22px" }}>Votre demande de devis</Heading>
      <Text>Bonjour {nom || ""}, votre demande a été enregistrée. Blondel Jardin étudiera votre chantier avant de vous confirmer un devis définitif.</Text>
      <Text style={{ fontWeight: 700 }}>Prestations demandées</Text><Text>{prestations?.join(" · ") || "À préciser"}</Text>
      {message && <Text style={{ whiteSpace: "pre-wrap" }}>{message}</Text>}
      {caracteristiques && <><Text style={{ fontWeight: 700 }}>Votre chantier</Text><Text style={{ whiteSpace: "pre-wrap" }}>{caracteristiques}</Text></>}
      {estimation && <><Text style={{ fontWeight: 700 }}>Estimation indicative</Text><Text style={{ whiteSpace: "pre-wrap" }}>{estimation}</Text></>}
      <Text style={{ fontSize: "12px", color: "#647064" }}>Ce récapitulatif ne remplace pas le devis définitif de Blondel Jardin.</Text>
    </Container>
  </Body>
</Html>;
export const template = { component: Email, subject: "Votre demande de devis — Blondel Jardin", displayName: "Récapitulatif de demande de devis", previewData: { nom: "Client", prestations: ["Tonte"], estimation: "Étude personnalisée nécessaire." } } satisfies TemplateEntry;