const PORTAL_PATH = "/cafeManagementOS";

export const ROUTES = {
  AUTH: {
    LOGIN: `${PORTAL_PATH}/access`,
    SIGNUP: `${PORTAL_PATH}/enroll`,
    PENDING: `${PORTAL_PATH}/pending`,
  },
} as const;