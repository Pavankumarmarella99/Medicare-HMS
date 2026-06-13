import { AVATAR_COLORS } from "../constants";

/**
 * Deterministically pick an avatar background color from a name string.
 */
export const getAvatarColor = (name) =>
  AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];

/**
 * Extract up to two uppercase initials from a full name.
 */
export const getInitials = (name) =>
  name
    .split(" ")
    .map((x) => x[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
