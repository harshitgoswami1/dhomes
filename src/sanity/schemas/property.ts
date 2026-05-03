import { defineField, defineType } from "sanity";

export const propertySchema = defineType({
  name: "property",
  title: "Property",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Property Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "propertyTypes",
      title: "Property Types",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Villa", value: "villa" },
          { title: "Apartment", value: "apartment" },
          { title: "House", value: "house" },
          { title: "Penthouse", value: "penthouse" },
          { title: "Commercial", value: "commercial" },
          { title: "Land", value: "land" },
        ],
        layout: "tags",
      },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 8,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "galleryImages",
      title: "Gallery Images",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
        },
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "Use a simple readable location, for example: Malibu, California",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "amenities",
      title: "Amenities",
      type: "array",
      of: [
        defineField({
          name: "amenity",
          title: "Amenity",
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Amenity Name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              title: "Amenity Description",
              type: "text",
              rows: 3,
            }),
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "description",
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "galleryImages.0",
      subtitle: "location",
    },
  },
});
