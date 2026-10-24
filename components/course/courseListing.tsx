import { Suspense } from 'react';
import { getCourseData } from '@/lib/api';
import { catalogItems } from '@/lib/batches';
import CourseCatalog from './courseCatalog';

export default async function CourseListing({ slug }: { slug: string }) {
   const items = catalogItems(await getCourseData());

   // The catalogue reads ?q= from the header search, which needs a Suspense boundary.
   return (
      <Suspense>
         <CourseCatalog items={items} slug={slug} />
      </Suspense>
   );
}
