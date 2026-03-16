export const apiToken = "";

export const baseUrl = "https://socialmedia.biswasandbrothers.com/public/";
export const imagePath =
  "https://socialmedia.biswasandbrothers.com/storage/app/public/";

export const login = `${baseUrl}api/login`;
export const addContent = `${baseUrl}api/post_content`;
export const googleLogin = `${baseUrl}api/google-login`;
export const editContent = `${baseUrl}api/update-content/`;
export const numberExist = `${baseUrl}api/user/number-exists`;
export const getDonationProjectList = `${baseUrl}api/getDonationProject`;
export const checkFriendStatus = `${baseUrl}api/friend-status`;
export const otpSend = `${baseUrl}api/appapi/sendOTP`;
export const addSingleProfileImage =
  `${baseUrl}api/upload-single-profile-images`;
export const appVersionChange = `${baseUrl}api/upload_image`;
export const addComment = `${baseUrl}api/addComment`;
export const getComments = `${baseUrl}api/getcomments`;
export const giveFireOnContent = `${baseUrl}api/giveFireOnContent`;
export const getNotifications = `${baseUrl}api/getNotifications`;
export const markNotiRead = `${baseUrl}api/markNotificationRead`;
export const contentDetails = `${baseUrl}api/getContentDetails`;
export const getContentByUserId = `${baseUrl}api/getContentByUser`;
export const voteOnComment = `${baseUrl}api/commentOnVote`;
export const getCommentListByVote = `${baseUrl}api/getCommentByVote`;
export const updateAuthorWrittingStatus =
  `${baseUrl}api/updateAuthorWrittingStatus`;
export const getAuthorWrittings = `${baseUrl}api/getAuthorWritingContent`;
export const requireAuthenticity = `${baseUrl}api/require-authenticity/`;
export const verifyOTP = `${baseUrl}api/appapi/OTPVerify`;
export const getAllContent = `${baseUrl}api/content`;
export const getLifeEvents = `${baseUrl}api/getEvents`;
export const addEvents = `${baseUrl}api/addevents`;
export const addContentImages = `${baseUrl}api/uploadContentImages`;
export const addHarmony = `${baseUrl}api/addharmony`;
export const getHarmony = `${baseUrl}api/getharmony`;
export const getUserDonation = `${baseUrl}api/getDonationProject`;
export const getAllUser = `${baseUrl}api/getUsers`;
export const getProjectImages = `${baseUrl}api/getProjectImages`;
export const getAllDonation = `${baseUrl}api/allTransactions`;
export const getAllDonationByUserId = `${baseUrl}api/getTransactions/`;
export const register = `${baseUrl}api/sign_up`;
export const getReview = `${baseUrl}api/getReviewByProject`;
export const addImages = `${baseUrl}api/addProjectImages`;
export const addTransactionByUser = `${baseUrl}api/addTransactionByUser`;
export const addReview = `${baseUrl}api/addReview`;
export const deleteProfileImage = `${baseUrl}api/delete-profile-image`;
export const updateAmountAndTrsStatus =
  `${baseUrl}api/updateUserAmountAndTransStatus`;
export const getProjectAmount = `${baseUrl}api/getProjectAmount`;
export const addActivity = `${baseUrl}api/addActtivity`;
export const addBank = `${baseUrl}api/addBank`;
export const getProfile = `${baseUrl}api/profile`;
export const addNote = `${baseUrl}api/notes/add`;
export const getNote = `${baseUrl}api/notes/get`;
export const updateNote = `${baseUrl}api/notes/update`;
export const deleteNote = `${baseUrl}api/notes/delete`;
export const addLike = `${baseUrl}api/content/addLike`;
export const removeLike = `${baseUrl}api/content/removeLike`;

// profile images
export const getProfileImages = `${baseUrl}api/profile-images`;
export const deleteProfileImages = `${baseUrl}api/delete-profile-image?`;
export const addProfileImages = `${baseUrl}api/upload-profile-images`;
export const updateProfileImgOrder = `${baseUrl}api/update-image-order`;
export const setDefaultProfileImage = `${baseUrl}api/set-default-profile-images`;

// friends
export const findFriends = `${baseUrl}api/find-friends`;
export const recommendFriends = `${baseUrl}api/recommendFriends`;
export const myFriendShip = `${baseUrl}api/getFriendShipList`;
export const sendFriendReq = `${baseUrl}api/friend-request/send`;
export const acceptFriendReq = `${baseUrl}api/friend-request/accept`;
export const getContentCollection = `${baseUrl}api/getCollection`;
export const makeCollection = `${baseUrl}api/makeCollection`;

export const getBadges = `${baseUrl}api/badges/by-user`;
export const getContentFlags = `${baseUrl}api/content-flags/get`;
export const addFlagOnContent = `${baseUrl}api/add-flag-on-content`;

// skill
export const getQuestions = `${baseUrl}api/skill-connect/skill-questions`;
export const addAnswer = `${baseUrl}api/skill-connect/add-answers`;

// like content
export const showWhoLikedContent = `${baseUrl}api/getConentLikesUser?`;
export const giveAuthenticityScore =
  `${baseUrl}api/give-authenticity-score`;

// vibe
export const getMood = `${baseUrl}api/moods/get-moods`;
export const createVibeRoom = `${baseUrl}api/vibe-room/create`;
export const activeVibeRoom = `${baseUrl}api/vibe-room/active`;
export const getRoomDetail = `${baseUrl}api/vibe-room/show/`;
export const joinVibeRoom = `${baseUrl}api/vibe/participant/join`;
export const leaveVibeRoom = `${baseUrl}api/vibe/participant/leave`;
export const kickParticipants = `${baseUrl}api/vibe/participant/kick`;
export const participantListInRoom = `${baseUrl}api/vibe/participant/list/1`;
export const addVibeMessage =
  `${baseUrl}api/vibe-message/vibe-room/message`;
export const getVibeMessage =
  `${baseUrl}api/vibe-message/vibe-room/messages`;
