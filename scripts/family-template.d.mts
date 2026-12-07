export const FAMILY_SCRIPT: string;

export function familyHead(options: {
  id: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
}): string;

export function familyHeader(options: { id: string; links?: readonly { href: string; say: string }[] }): string;

export function familyUnreviewed(options: { id: string }): string;
export function familyFooter(options: { id: string }): string;
