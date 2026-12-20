import { ApiError } from '../../utils/ApiError.js';
import { buildPaginationMeta, parsePagination } from '../../utils/pagination.js';
import { UserProfile } from '../profile/profile.model.js';
import { Portfolio } from '../portfolio/portfolio.model.js';
import { ContactMessage } from './contactMessage.model.js';

export async function submitPublicContactMessage(username, payload) {
  const profile = await UserProfile.findOne({ username: username.toLowerCase() });
  if (!profile || !profile.isPublic) {
    throw new ApiError(404, 'Portfolio not found');
  }

  const portfolio = await Portfolio.findOne({ user: profile.user });
  if (!portfolio || portfolio.status === 'draft') {
    throw new ApiError(404, 'Portfolio is not accepting messages');
  }

  const msg = await ContactMessage.create({
    recipient: profile.user,
    senderName: payload.senderName,
    senderEmail: payload.senderEmail,
    subject: payload.subject,
    message: payload.message,
  });

  return {
    id: msg._id,
    createdAt: msg.createdAt,
  };
}

export async function listOwnerMessages(userId, query = {}) {
  const { page, limit, skip } = parsePagination(query);
  const filter = { recipient: userId };
  if (query.status && ['unread', 'read', 'archived'].includes(query.status)) {
    filter.status = query.status;
  }

  const [messages, total, unreadCount] = await Promise.all([
    ContactMessage.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    ContactMessage.countDocuments(filter),
    ContactMessage.countDocuments({ recipient: userId, status: 'unread' }),
  ]);

  return {
    messages: messages.map((m) => m.toJSON()),
    meta: {
      ...buildPaginationMeta({ page, limit, total }),
      unreadCount,
    },
  };
}

export async function updateMessageStatus(userId, messageId, status = 'read') {
  const update = { status };
  if (status === 'read') {
    update.readAt = new Date();
  }

  const msg = await ContactMessage.findOneAndUpdate(
    { _id: messageId, recipient: userId },
    { $set: update },
    { new: true },
  );

  if (!msg) {
    throw new ApiError(404, 'Message not found');
  }

  return msg.toJSON();
}

export async function deleteOwnerMessage(userId, messageId) {
  const msg = await ContactMessage.findOneAndDelete({ _id: messageId, recipient: userId });
  if (!msg) {
    throw new ApiError(404, 'Message not found');
  }
  return msg.toJSON();
}
