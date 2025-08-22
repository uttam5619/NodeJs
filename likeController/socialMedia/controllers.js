const { User } = require("./user.Model");
const { Post } = require("./post.Model");
const { Like } = require("./like.Model");

const createUser = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const doesUserExist = await User.find({ email: email });
  if (doesUserExist) {
    return res.status(400).json({ message: "User already exists" });
  }
  const newUser = new User({
    username: name,
    email: email,
    password: password,
  });
  // write a function to generate unique usernames
  const username = "demoUser"; // This should be replaced with a function that generates a unique username.
  newUser.userName = username;
  // Save the user to the database
  await newUser.save();
  //fetch the user without password from the database
  const user = await User.findOne({ email: email }).select("-password");
  // Sending a success response
  res.status(201).json({ message: "User created successfully", user: user });
};

const getUser = (req, res) => {};

const updateuser = (req, res) => {};

const deleteuser = (req, res) => {};

const likeAPost = async (req, res) => {

    const user = req.user;
    const { postId } = req.params;
    if (!postId) {
        return res.status(400).json({ message: "Post ID is required" });
    }
    const likedPost = await Like.findOne({ likedOnPost: postId });
    if (!likedPost) {
        return res.status(404).json({ message: "Post not found" });
    }
    // Check if the user has already liked the post
     const alreadyLiked = likedPost.LikedBy.includes(user._id);
    if (alreadyLiked) {
        return res.status(400).json({ message: "You have already liked this post" });
        // or you can undo the like
    }
    likedPost.like += 1;
    likedPost.LikedBy.push(user._id);
    await likedPost.save();
    res.status(200).json({ message: "Post liked successfully"})

};

const undoTheLike = async (req, res) => {}

const dislikeAPost = (req, res) => {};

const undoTheDislike = (req, res) => {};

const createPost = async (req, res) => {

    const user = req.user;
    const { postContent } = req.body;
    if (!postContent) {
        return res.status(400).json({ message: "Post content is required" });
    }
    /* we will extract the information of user from the request object as
        user=req.user;
        (user=req.user). This will be done using middleware that will verify the token and extract the user information from it
    */
    const newPost = new Post({
        postContent: postContent,
        postedBy: user._id,
    });
    await newPost.save();
    const postId = newPost._id;
    //fetch the current post from the database
    const post = await Post.findOne({ _id: postId }).select('-likesOnPost');
    await post.populate('postedBy');
    res.status(201).json({ message: "Post created successfully", post: post });
};

const getPost = (req, res) => {};

const updatePost = (req, res) => {};

const deletePost = (req, res) => {};

const followAUser = (req, res) => {};

const unFollowAUser = (req, res) => {};