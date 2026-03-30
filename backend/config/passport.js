import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import FacebookStrategy from "passport-facebook";
import User from "../models/User.js";
import dotenv from "dotenv";
dotenv.config();
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${process.env.SERVER_URL}/api/auth/google/callback`,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value || "";
        const avatar = profile.photos?.[0]?.value || "";
        const name = profile.displayName || "Google User";

        let user = await User.findOne({
          $or: [{ googleId: profile.id }, { email }],
        });

        if (user) {
          user.googleId = profile.id;
          user.provider = "google";
          user.name = user.name || name;
          user.avatar = user.avatar || avatar;
          user.isEmailVerified = true;
          await user.save();

          return done(null, user);
        }

        user = await User.create({
          name,
          email,
          phone: "",
          avatar,
          provider: "google",
          googleId: profile.id,
          isEmailVerified: true,
        });

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

passport.use(
  new FacebookStrategy(
    {
      clientID: process.env.FACEBOOK_APP_ID,
      clientSecret: process.env.FACEBOOK_APP_SECRET,
      callbackURL: `${process.env.SERVER_URL}/api/auth/facebook/callback`,
      profileFields: ["id", "displayName", "emails", "photos"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value || `${profile.id}@facebook.com`;
        const avatar = profile.photos?.[0]?.value || "";
        const name = profile.displayName || "Facebook User";

        let user = await User.findOne({
          $or: [{ facebookId: profile.id }, { email }],
        });

        if (user) {
          user.facebookId = profile.id;
          user.provider = "facebook";
          user.name = user.name || name;
          user.avatar = user.avatar || avatar;
          user.isEmailVerified = true;
          await user.save();

          return done(null, user);
        }

        user = await User.create({
          name,
          email,
          phone: "",
          avatar,
          provider: "facebook",
          facebookId: profile.id,
          isEmailVerified: true,
        });

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

export default passport;