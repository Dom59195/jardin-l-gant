import servicesPersonne from "@/assets/logo-sap-384.webp.asset.json";
import creditImmediat from "@/assets/logo-credit-384.webp.asset.json";

export function LogosServicesPersonne({ compact = false, logo }: { compact?: boolean; logo?: "services" | "credit" }) {
  return (
    <div className={logo ? "w-fit" : "flex w-fit items-start gap-8"}>
      {logo !== "credit" && (
      <img
        src={servicesPersonne.url}
        alt="Services à la personne"
        width={384}
        height={279}
        loading="lazy"
        decoding="async"
        className={`shrink-0 object-contain ${compact ? "h-16 w-24" : "h-auto w-28 sm:w-32"}`}
      />
      )}
      {logo !== "services" && (
      <img
        src={creditImmediat.url}
        alt="50 % de crédit d’impôt immédiat"
        width={384}
        height={353}
        loading="lazy"
        decoding="async"
        className={`shrink-0 object-contain ${!logo ? "mt-5" : ""} ${compact ? "h-16 w-16" : "h-auto w-24 sm:w-28"}`}
      />
      )}
    </div>
  );
}