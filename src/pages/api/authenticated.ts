import { NextApiResponse } from 'next';
import { NextIronRequest, withSession } from 'src/auth/session';
import { Routes } from 'src/constants/route';
import { apiInstanceAuthentication } from 'src/providers/authProvider';

const ALLOWED_API_PREFIXES = [
  '/sign-in',
  '/sign-up',
  '/token-refresh',
  '/users',
  '/system-settings',
  '/basic-data',
  '/tour-retail',
  '/tour-retail-detail',
  '/agencies',
];

function isAllowedUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  if (url.includes('://') || url.startsWith('//')) return false;
  return ALLOWED_API_PREFIXES.some((prefix) => url.startsWith(prefix));
}

export default withSession(async (request: NextIronRequest, res: NextApiResponse) => {
  try {
    let url = '';
    let body: Record<string, unknown> | null = null;

    if (request.method === 'GET' || request.method === 'DELETE') {
      const { url: link, ...others } = request.query;
      url = Array.isArray(link) ? link[0] : (link ?? '');
      body = others;
    }

    if (request.method === 'POST' || request.method === 'PUT' || request.method === 'PATCH') {
      const { url: link, ...others } = request.body;
      url = link;
      body = others;
    }

    if (!isAllowedUrl(url)) {
      return res.status(400).json({ message: 'Invalid API endpoint' });
    }

    const data = await apiInstanceAuthentication({
      request,
      url,
      data: body,
    });
    return res.status(data?.status).send(data?.data || []);
  } catch (error: any) {
    if (error?.response?.data?.statusCode === 401 || error?.response?.status === 401) {
      request.session?.destroy();
      request.push(`${Routes.SIGN_IN}?action=logout`);
      res.end();
      return;
    }

    return res
      .status(error?.response?.data?.statusCode || error?.response?.status || 500)
      .send(error?.response?.data || []);
  }
});
