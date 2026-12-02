import type { Publication, PublicationType } from "@/data/types";

export type PublicationFilters = {
  year?: string;
  type?: PublicationType | "all" | "";
  keyword?: string;
};

export function sortPublications(items: Publication[]): Publication[] {
  return [...items].sort((a, b) => {
    const imagePriority = Number(Boolean(b.abstractImage)) - Number(Boolean(a.abstractImage));

    return imagePriority || (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title);
  });
}

export function getSelectedPublications(items: Publication[], limit = 6): Publication[] {
  return sortPublications(items.filter((item) => item.selected)).slice(0, limit);
}

export function filterPublications(items: Publication[], filters: PublicationFilters): Publication[] {
  const year = filters.year && filters.year !== "all" ? Number(filters.year) : undefined;
  const type = filters.type && filters.type !== "all" ? filters.type : undefined;
  const keyword = filters.keyword?.trim().toLowerCase();

  return sortPublications(
    items.filter((item) => {
      const matchesYear = year ? item.year === year : true;
      const matchesType = type ? item.type === type : true;
      const searchable = [
        item.title,
        item.authors,
        item.venue,
        item.status,
        item.type,
        ...item.tags
      ]
        .join(" ")
        .toLowerCase();
      const matchesKeyword = keyword ? searchable.includes(keyword) : true;

      return matchesYear && matchesType && matchesKeyword;
    })
  );
}

export function getPublicationYears(items: Publication[]): number[] {
  return Array.from(new Set(items.map((item) => item.year).filter((year): year is number => year !== null))).sort((a, b) => b - a);
}

export function getPublicationTypes(items: Publication[]): PublicationType[] {
  return Array.from(new Set(items.map((item) => item.type))).sort();
}

export function getPublicationTags(items: Publication[]): string[] {
  return Array.from(new Set(items.flatMap((item) => item.tags))).sort((a, b) => a.localeCompare(b));
}
