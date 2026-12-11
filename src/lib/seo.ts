import { SITE } from '@/constants';

export function canonical(path: string) {
  return {
    rel: 'canonical' as const,
    href: new URL(path, SITE.url).toString()
  };
}
