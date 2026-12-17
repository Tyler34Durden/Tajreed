const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = import.meta.env.VITE_STRAPI_TOKEN;

interface FetchStrapiOptions extends RequestInit {
  path: string;
  query?: string;
  optionalStatus?: number[];
  logErrors?: boolean;
}

export async function fetchStrapi<T>({
  path,
  query = '',
  optionalStatus = [],
  logErrors = true,
  ...options
}: FetchStrapiOptions): Promise<T> {
  try {
    const requestUrl = `${STRAPI_URL}/api${path}${query ? `?${query}` : ''}`;

    const headers = {
      'Content-Type': 'application/json',
      ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
      ...options.headers,
    };

    const response = await fetch(requestUrl, { ...options, headers });

    if (!response.ok) {
      if (optionalStatus.includes(response.status)) {
        return { data: null, meta: {} } as T;
      }

      throw new Error(`An error occurred while fetching data: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (logErrors) {
      console.error('Strapi API Error:', error);
    }
    throw error;
  }
}

export function getStrapiMedia(url?: string | null): string | null {
  if (!url) {
    return null;
  }

  if (url.startsWith('http') || url.startsWith('//')) {
    return url;
  }

  return new URL(url, STRAPI_URL).href;
}

export function getMediaUrl(media: any): string | null {
  if (!media) return null;

  if (typeof media === 'string') {
    return getStrapiMedia(media);
  }

  if (Array.isArray(media)) {
    return getMediaUrl(media[0]);
  }

  const preferredFormat =
    media.url ||
    media.formats?.medium?.url ||
    media.formats?.small?.url ||
    media.formats?.thumbnail?.url;

  if (preferredFormat) {
    return getStrapiMedia(preferredFormat);
  }

  if (media.data) {
    return Array.isArray(media.data)
      ? getMediaUrl(media.data[0])
      : getMediaUrl(media.data);
  }

  if (media.attributes?.url) {
    return getStrapiMedia(media.attributes.url);
  }

  return null;
}

export function richTextToPlainText(value: any): string {
  if (!value) return '';
  if (typeof value === 'string') return value;

  if (Array.isArray(value)) {
    return value
      .map((block) => {
        if (typeof block === 'string') return block;
        if (Array.isArray(block.children)) {
          return block.children.map((child: any) => child.text || '').join('');
        }
        return block.text || '';
      })
      .filter(Boolean)
      .join('\n\n');
  }

  return value.text || '';
}

export async function placeOrder(checkout: any) {
  const response = await fetch(`${STRAPI_URL}/api/orders/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(checkout),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error?.message || result.message || 'Could not place order');
  }

  return result.data;
}

async function postToStrapi(path: string, init: RequestInit, fallbackMessage: string) {
  const response = await fetch(`${STRAPI_URL}/api${path}`, init);
  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.error?.message || result.message || fallbackMessage);
  }

  return result.data;
}

/** Sends the "Reflect on Tajreed" form. Lands unpublished for editor review. */
export async function submitReflection(formData: FormData) {
  return postToStrapi(
    '/reflections/submit',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(formData.entries())),
    },
    'Could not send your reflection'
  );
}

/**
 * Sends the "Join Tajreed" artist application. Posted as multipart so the
 * optional work sample rides along; the browser sets the boundary, so this
 * must not declare a Content-Type.
 */
export async function submitApplication(formData: FormData) {
  return postToStrapi(
    '/submissions/submit',
    { method: 'POST', body: formData },
    'Could not send your application'
  );
}

export async function fetchHomePage() {
  return fetchStrapi({
    path: '/home-page',
    query: 'populate=*',
  });
}

export async function fetchSiteSetting() {
  return fetchStrapi({
    path: '/site-setting',
    query: 'populate=*',
    optionalStatus: [404],
    logErrors: false,
  });
}
