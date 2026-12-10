export const publicationHandoff = {
  error: 'The admin editor saves drafts only. Publish, edit or remove live articles through the TeamBotics BLOGS review workflow.',
  workflow: 'https://github.com/nickhilster/BLOGS/blob/main/teambotics/PUBLISHING.md',
};

export function wouldChangePublishedPost(incomingStatus: unknown, currentStatus?: string): boolean {
  return incomingStatus === 'published' || currentStatus === 'published';
}
