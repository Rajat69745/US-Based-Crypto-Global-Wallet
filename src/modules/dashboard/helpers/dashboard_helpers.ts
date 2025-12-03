/**
 * Shortens a long string like a wallet address.
 * Example: 0x1a2b3c4d5e6f7g8h9i0j7f8e -> 0x1a2b....7f8e
 */
export const shortenAddress = (
  address: string,
  prefixLength = 6,
  suffixLength = 4
): string => {
  if (!address) return "";
  if (address.length <= prefixLength + suffixLength) return address;

  const prefix = address.slice(0, prefixLength);
  const suffix = address.slice(-suffixLength);
  return `${prefix}....${suffix}`;
};
