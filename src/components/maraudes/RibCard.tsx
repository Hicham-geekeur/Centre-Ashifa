"use client";

import { useState } from "react";
import { Check, Copy, Landmark } from "lucide-react";

/** RIB dédié au projet Ashifa Maraudes (distinct des dons pour la Roqya). */
export const maraudesRib = {
  holder: "ASHIFA ASSOCIATION",
  iban: "BE19 9771 0801 5712",
  bic: "PAYVBEB2XXX",
  bank: "MuscPay (Paynovate, Bruxelles)",
} as const;

function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Presse-papiers indisponible : la valeur reste sélectionnable à la main.
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-border/60 bg-accent/30 px-4 py-3">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p className="mt-0.5 font-mono text-base font-semibold tracking-wider break-all select-all">
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copier ${label}`}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-white px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-primary" /> Copié
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" /> Copier
          </>
        )}
      </button>
    </div>
  );
}

export function RibCard() {
  return (
    <div className="rounded-2xl border border-border/50 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Landmark className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold">Soutenir les maraudes par virement</h3>
          <p className="text-sm text-muted-foreground">
            Compte dédié, distinct des dons pour les séances.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="rounded-lg border border-border/60 bg-accent/30 px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Titulaire du compte
          </p>
          <p className="mt-0.5 font-semibold">{maraudesRib.holder}</p>
        </div>
        <CopyField label="IBAN" value={maraudesRib.iban} />
        <CopyField label="BIC" value={maraudesRib.bic} />
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Libellé conseillé : <span className="font-medium text-foreground">Don maraudes</span>.
        Banque : {maraudesRib.bank}.
      </p>
    </div>
  );
}
