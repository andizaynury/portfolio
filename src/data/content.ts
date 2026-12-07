import { getCollection } from 'astro:content';
const byOrder = (a: any, b: any) => a.order - b.order;
const load = async (name: 'projects' | 'achievements' | 'testimonials') => (await getCollection(name)).map(e => ({ ...e.data, slug: e.id }) as any).sort(byOrder);
export const getProjects = () => load('projects');
export const getAchievements = () => load('achievements');
export const getTestimonials = () => load('testimonials');
