import { eventHandler, readBody } from 'h3';
import { verifyAccessToken } from '~/utils/jwt-utils';
import { dismissNotification } from '~/utils/notification-store';
import { unAuthorizedResponse, useResponseSuccess } from '~/utils/response';

export default eventHandler(async (event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }
  const body = await readBody<{ id?: unknown }>(event);
  if (typeof body?.id === 'string') {
    dismissNotification(body.id);
  }
  return useResponseSuccess(null);
});
