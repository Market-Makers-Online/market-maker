import { getPageBlocks } from "@/lib/dataLayer";
import { LayoutConstant } from "@/lib/constants";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import BlockRenderer from "@/lib/dataProvider";

const BASE_URL = (process.env.NEXT_PUBLIC_APP_BASE_URL || 'http://localhost:3001').replace(/\/$/, '')
type Props = {
   params: Promise<{ slug?: string[] }>,
};

export async function generateMetadata({ params }: Props) {
   const { slug: slugArray } = await params;
   const slug = slugArray?.[0] ?? '';
   const subSlug = slugArray?.[1] ?? '';

   const { metaTitle, metaDescription, course } = await getPageBlocks(slug, subSlug);
   const canonicalUrl = `${BASE_URL}/${slugArray?.join('/') ?? ''}`
   const image = course?.image?.url

   return {
      title: metaTitle,
      description: metaDescription,
      alternates: {
         canonical: canonicalUrl
      },

      metadataBase: new URL(BASE_URL),
      openGraph: {
         title: metaTitle,
         description: metaDescription,
         url: canonicalUrl,
         siteName: 'Market Makers',
         type: 'website',
         locale: 'en_IN',
         // The course poster on course pages; other pages fall back to the platform's default preview.
         ...(image && { images: [{ url: image, alt: course?.image?.alt || metaTitle }] }),
      },
   };
};

export default async function Page({ params }: Props) {
   const { slug: slugArray } = await params;
   const slug = slugArray?.[0] ?? '';
   const subSlug = slugArray?.[1] ?? '';

   const session = await auth();

   const { layout, pageTitle, blocks, course } = await getPageBlocks(slug, subSlug);
   if (layout === LayoutConstant.NOT_FOUND)
      return notFound();

   return (
      blocks.map((block: any, idx: number) =>
         <div key={idx}>
            {BlockRenderer(slug, block, session?.user, pageTitle, course)}
         </div>
      )
   );
}
