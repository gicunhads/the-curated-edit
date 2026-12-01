export interface Category { slug: string; title: string }
export interface Collection extends Category { intro: string; subtitle?: string }
export interface Product { brand?: string; subcategory?: string; id: string; slug: string; title: string; category: string; collectionIds: string[]; description: string; whyWePickedIt: string; image: string; imageAlt: string; imageSource: string; imageRights: string; affiliateUrl: string; amazonMarketplace: string; asin: string; featured: boolean; published: boolean; createdAt: string; tags: string[] }
export interface Article extends Category { category: string; summary: string; body: { heading: string; text: string }[]; productSlugs?: string[]; published: boolean; publishedAt: string; updatedAt: string }
export interface Edit { id: string; title: string; intro: string; category: string; collectionId: string; image: string; imageAlt: string; asins: string[]; published: boolean; createdAt: string }
