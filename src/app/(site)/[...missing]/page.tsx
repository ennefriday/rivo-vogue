import { notFound } from 'next/navigation';

/** Sends unknown addresses to the site's own "not found" page, with its header and footer. */
export default function Missing() {
  notFound();
}
