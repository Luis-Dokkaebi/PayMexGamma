import Image from "next/image";

/** Logos oficiales (negro sobre transparente); en modo oscuro se invierten a blanco. */
export function BrandWordmark({ className = "h-6 w-auto" }: { readonly className?: string }) {
  return (
    <Image
      src="/brand/paymex-wordmark.png"
      alt="PAYMEX BTC"
      width={1763}
      height={249}
      priority
      className={`${className} dark:invert`}
    />
  );
}

export function BrandIcon({ className = "h-8 w-auto" }: { readonly className?: string }) {
  return (
    <Image
      src="/brand/paymex-icon.png"
      alt="Pay Mex"
      width={962}
      height={1296}
      className={`${className} dark:invert`}
    />
  );
}
