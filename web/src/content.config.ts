import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Proyectos: una carpeta por proyecto en src/content/proyectos/<nombre>/ con un index.md y sus imágenes.
// Las carpetas que empiezan con "_" (como _ejemplo) no se publican.
const proyectos = defineCollection({
  loader: glob({
    pattern: '[!_]*/index.md',
    base: './src/content/proyectos',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      cliente: z.string().optional(),
      tipo: z.enum(['Web', 'Sistema', 'Automatización']),
      anio: z.number().int(),
      resumen: z.string().max(180),
      portada: image(),
      portadaAlt: z.string(),
      galeria: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      link: z.string().url().optional(),
      tecnologias: z.array(z.string()).default([]),
      destacado: z.boolean().default(false),
      borrador: z.boolean().default(false),
    }),
});

// Reseñas: un archivo .md por reseña en src/content/resenas/. El texto va en el cuerpo del archivo.
// Los archivos que empiezan con "_" no se publican. La sección aparece sola cuando hay al menos una.
const resenas = defineCollection({
  loader: glob({ pattern: '[!_]*.md', base: './src/content/resenas' }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      negocio: z.string(),
      proyecto: z.string().optional(), // nombre de la carpeta del proyecto, para enlazarlo
      fecha: z.coerce.date(),
      foto: image().optional(),
      borrador: z.boolean().default(false),
    }),
});

export const collections = { proyectos, resenas };
