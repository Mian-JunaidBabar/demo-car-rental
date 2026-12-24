import { site } from "@/lib/site";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap">
      <svg width="44" height="44" viewBox="0 0 64 64" aria-hidden="true" focusable="false" className="shrink-0">
        <rect width="64" height="64" rx="15" fill="#8fe32b"/>
        <path fill="#0b121b" d="M32 8c1.1 3.2 3.300 4.700 6.200 6.500C43.800 18 47.200 22.300 48.600 28l5.200 1.900c2 .7 3.200 2.500 3.200 4.600V42a3 3 0 0 1-3 3h-2.200a7.200 7.200 0 0 0-14.200 0H26.400a7.200 7.200 0 0 0-14.200 0H10a3 3 0 0 1-3-3v-7.300c0-2.300 1.500-4.200 3.700-4.800l4.700-1.300C16.800 22.600 20.200 18 25.800 14.500 28.700 12.700 30.900 11.200 32 8Z"/>
        <path fill="#8fe32b" d="M30 18.200V28H19.800c1.500-4.200 4.900-7.300 10.200-9.800Zm4 0V28h10.200c-1.500-4.200-4.900-7.300-10.200-9.800Z"/>
        <circle cx="19.300" cy="46.300" r="4.700" fill="#0b121b"/><circle cx="44.700" cy="46.300" r="4.700" fill="#0b121b"/>
      </svg>
      <span className="flex flex-col leading-tight">
        <span className="text-xl font-extrabold text-white">{site.name}</span>
        <span className="text-sm text-white/85">{site.tagline}</span>
      </span>
    </span>
  );
}
