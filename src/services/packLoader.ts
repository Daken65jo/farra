import {
  CategoryPackSchema,
  ManifestSchema,
  type CategoryPack,
  type PackManifest,
} from '../schema/pack';
import { resolvePublicAssetUrl } from '../utils/assets';

let manifestCache: PackManifest | null = null;
const packCache = new Map<string, CategoryPack>();

export async function loadManifest(): Promise<PackManifest> {
  if (manifestCache) return manifestCache;

  const url = resolvePublicAssetUrl('data/manifest.json?groups=6');
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`تعذّر تحميل فهرس الفئات (${res.status})`);
  }
  const raw = await res.json();
  manifestCache = ManifestSchema.parse(raw);
  return manifestCache;
}

export async function loadCategoryPack(categoryId: string): Promise<CategoryPack> {
  const cached = packCache.get(categoryId);
  if (cached) return cached;

  const url = resolvePublicAssetUrl(`data/packs/${categoryId}.json?groups=6`);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`تعذّر تحميل فئة ${categoryId} (${res.status})`);
  }
  const raw = await res.json();
  const parsed = CategoryPackSchema.parse(raw);
  packCache.set(categoryId, parsed);
  return parsed;
}

export async function loadCategoryPacks(categoryIds: readonly string[]): Promise<CategoryPack[]> {
  return Promise.all(categoryIds.map((id) => loadCategoryPack(id)));
}

export function clearPackLoaderCache(): void {
  manifestCache = null;
  packCache.clear();
}
