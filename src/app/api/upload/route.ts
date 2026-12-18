import { auth } from '@/lib/auth';
import { getImageError } from '@/lib/validate';

// Uploads a photo to ImgBB. This runs on the server, so the API key stays private.
export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) {
    return Response.json({ message: 'Please log in first.' }, { status: 401 });
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get('image');
  if (!(file instanceof File)) {
    return Response.json({ message: 'Please choose a photo.' }, { status: 400 });
  }
  const error = getImageError(file);
  if (error) {
    return Response.json({ message: error }, { status: 400 });
  }

  const body = new FormData();
  body.append('key', process.env.IMGBB_API_KEY as string);
  body.append('image', file);

  const response = await fetch('https://api.imgbb.com/1/upload', { method: 'POST', body });
  if (!response.ok) {
    console.error('ImgBB did not take the photo:', response.status, await response.text());
    return Response.json(
      { message: 'We could not upload this photo. Please try another one.' },
      { status: 502 },
    );
  }

  const result = await response.json();
  return Response.json({ url: result.data.url });
}
