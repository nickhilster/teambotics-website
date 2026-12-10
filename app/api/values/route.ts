import { proxyReviewedValues } from "@/lib/values/proxy";

export const dynamic = 'force-dynamic';

export async function GET() {
  return proxyReviewedValues(process.env.VALUES_BLOG_ORIGIN);
}
