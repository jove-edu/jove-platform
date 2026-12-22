/** Corrections to the printed guides, shown on /support/<kit>/<id>. Key: "jugaad/P03". These pages are public: describe the fix, not the whole step. */
const ERRATA: Record<string, string[]> = {};

export const errataFor = (kit: string, id: string) => ERRATA[`${kit}/${id}`] ?? [];
