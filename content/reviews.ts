/**
 * Student reviews. Only real students, only with written consent (item 5 of the consent form).
 * The review sections stay hidden while this list is empty.
 * photo: put the file in public/people and write '/people/name.jpg', or leave it out.
 */
export type Review = { name: string; course: string; university: string; intake: string; quote: string; photo?: string };
export const reviews: Review[] = [];
