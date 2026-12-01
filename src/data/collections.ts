import type { Collection } from '../types'
import { slugify } from './categories'
export const collections: Collection[] = [
 ['Vintage Is the New New','Old pieces and vintage-inspired finds with real character.'],
 ['The Old Money Edit','Quiet shapes, natural textures and pieces that work together.'],
 ['The Scandinavian Home','Light, warmth and useful objects for calm rooms.'],
 ['The Pilates Girl','Comfortable layers and simple essentials for movement.'],
 ['The Tennis Club','Court-inspired style with practical details.'],
 ['The Study Edit','A desk that helps you focus.'],
 ['Everyday Luxury','Small upgrades to daily rituals.'],
 ['Weekend Away','Pack lightly and keep what you need close.'],
 ['The Beauty Ritual','An uncluttered approach to your vanity.'],
].map(([title, intro]) => ({ title, intro, slug: slugify(title) }))
