import React from "react";
import { Body, Button, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";

interface Props { nom?: string }
const REVIEW_URL = "https://g.page/r/Ces910p44KhOEAE/review";

const Email = ({ nom }: Props) => (
  <Html lang="fr" dir="ltr">
    <Head />
    <Preview>Merci pour votre confiance — Blondel Jardin</Preview>
    <Body style={{ backgroundColor: "#f7f6f1", fontFamily: "Arial, sans-serif" }}>
      <Container style={{ backgroundColor: "#ffffff", margin: "32px auto", padding: "32px 26px", maxWidth: "560px" }}>
        <Text style={{ color: "#6b8f3a", fontSize: "13px", fontWeight: 700, letterSpacing: "1px" }}>BLONDEL JARDIN</Text>
        <Heading style={{ color: "#1c2a1f", fontSize: "24px" }}>Merci pour votre confiance{nom ? `, ${nom}` : ""} !</Heading>
        <Text style={{ color: "#344238", fontSize: "15px", lineHeight: "1.7" }}>Nous espérons que votre chantier vous apporte entière satisfaction. Votre avis compte beaucoup pour nous et aide d’autres personnes à découvrir Blondel Jardin.</Text>
        <Text style={{ color: "#344238", fontSize: "15px", lineHeight: "1.7" }}>Si vous avez quelques instants, vous pouvez partager votre expérience en cliquant sur le bouton ci-dessous :</Text>
        <Button href={REVIEW_URL} style={{ backgroundColor: "#315b3b", borderRadius: "999px", color: "#ffffff", padding: "14px 22px", textDecoration: "none" }}>Laisser un avis Google</Button>
        <Text style={{ color: "#6b7a6e", fontSize: "13px", lineHeight: "1.6" }}>Merci encore et à bientôt,<br />Blondel Jardin</Text>
      </Container>
    </Body>
  </Html>
);

export const template = {
  component: Email,
  subject: "Merci pour votre confiance — votre avis nous intéresse",
  displayName: "Demande d’avis Google",
  previewData: { nom: "Marie" },
} satisfies TemplateEntry;
