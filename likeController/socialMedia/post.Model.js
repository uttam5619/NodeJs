const mongoose = require("mongoose");
const Schema = require("mongoose").Schema;
const { Like } = require("./like.Model");
const { User } = require("./user.Model");

const postSchema = new Schema(
  {
    postContent: {
      type: String,
      required: true,
      trim: true,
      maxlength: [500, "Post content cannot exceed 500 characters"],
    },
    postedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    likesOnPost: [
        {
            type: Schema.Types.ObjectId,
            ref: "Like",
        },
    ],
  },
  { timestamps: true }
);

export const Post = mongoose.model("Post", postSchema);
