import bcrypt from "bcryptjs";
import User from "../../models/User.js";
import {
  createAccessToken,
  createRefreshToken,
  hashToken,
} from "./tokenService.js";

export const loginUserService = async ({ email, password }) => {
  const user = await User.findOne({ email });

  if (!user) {
    return { ok: false, status: 401, message: "Invalid credentials" };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return { ok: false, status: 401, message: "Invalid credentials" };
  }

  const accessTokenData = createAccessToken(user._id);
  const refreshTokenData = createRefreshToken(user._id);

  user.refreshTokenHash = hashToken(refreshTokenData.token);
  user.refreshTokenExpiresAt = new Date(
    Date.now() + refreshTokenData.expiresIn * 1000,
  );

  await user.save();

  return {
    ok: true,
    status: 200,
    data: {
      message: "Login successful",
      tokenType: "Bearer",
      accessToken: accessTokenData.token,
      accessTokenExpiresIn: accessTokenData.expiresIn,
      refreshToken: refreshTokenData.token,
      refreshTokenExpiresIn: refreshTokenData.expiresIn,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    },
  };
};
