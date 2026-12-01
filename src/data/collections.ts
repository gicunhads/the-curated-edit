import type { Collection } from '../types'
import { slugify } from './categories'
const core: Collection[] = [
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

export const collections: Collection[] = [...core, {
  slug: 'gallery-wall-edit', title: 'The Gallery Wall Edit', subtitle: 'Walls with a little more to say.',
  intro: `Botanical illustrations, curious little creatures, vintage-inspired frames and artwork that feels like it has a story.

A collection for those who believe a wall deserves something more interesting than another beige abstract print.

Mix different frames, combine old and new, and don't worry too much about everything matching. The beauty of a gallery wall is that it can grow alongside you.`,
}]
