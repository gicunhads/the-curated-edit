export interface Category { slug: string; title: string }
export interface Collection extends Category { intro: string }
export interface Product { brand?: string; id: string; slug: string; title: string; category: string; collectionIds: string[]; description: string; whyWePickedIt: string; image: string; imageAlt: string; imageSource: string; imageRights: string; affiliateUrl: string; amazonMarketplace: string; asin: string; featured: boolean; published: boolean; createdAt: string; tags: string[] }
export interface Article extends Category { category: string; summary: string; body: { heading: string; text: string }[]; productSlugs?: string[]; published: boolean; publishedAt: string; updatedAt: string }
