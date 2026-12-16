import catalogRaw from './catalog.json';
import categoriesRaw from './categories.json';
import siteInfoRaw from './siteInfo.json';
import type { Category, Product, SiteInfo } from '../types/catalog';

export const catalog: Product[] = catalogRaw as Product[];
export const categories: Category[] = categoriesRaw as Category[];
export const siteInfo: SiteInfo = siteInfoRaw as SiteInfo;
