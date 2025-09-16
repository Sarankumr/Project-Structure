export enum StatusCodes {
  OK = 200,

  CREATED = 201,

  SUCCESS = 201,

  ACCEPTED = 202,

  NO_CONTENT = 204,

  PARTIAL_CONTENT = 206,

  REDIRECT = 302,

  BAD_REQUEST = 400,

  UNAUTHORIZED = 401,

  FORBIDDEN = 403,

  NOT_FOUND = 404,

  REQUEST_TIMEOUT = 408,

  CONFLICT = 409,

  LENGTH_REQUIRED = 411,

  INVALID_TOKEN = 420,

  ACCESS_TOKEN_EXPIRED = 421,

  DEVICE_ID_MISMATCH = 422,

  REFRESH_TOKEN_EXPIRED = 423,

  PLAYER_BAN = 424,

  TOO_MANY_REQUEST=429,


  INTERNAL_SERVER_ERROR = 500,

  APP_UPDATE = 501,
  APP_UNDER_MAINTENANCE = 502,


  SERVICE_UNAVAILABEL = 502,

  HTTP_VERSION_NOT_SUPPORTED = 505,
}

export const ResponseCodes = {
  UPGRADE: "SM00", //New Version - App Update Screen
  MAINTENANCE: "SM01", //System Maintenance - Maintenance Screen

  PLAYER_BANNED: "UN99", //Player Banned. Use the message from the response and direct to login screen.
  //GENERAL: "UN01", //General Communication - Display the Description in Alert box and continue to rest of the flow
  ACCESS_TOKEN_EXPIRE:'IT02',
  INVALID_TOKEN:'IT01',

  USERNOTFOUND: "PS00", //User Not Found - Signup Screen
  OK: "OK" //User found
}
