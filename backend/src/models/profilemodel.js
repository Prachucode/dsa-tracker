import mongoose from "mongoose";
import bcrypt from "bcrypt";

const validateEmail = function (email) {
  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
};

const validatePassword = function (password) {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    return passwordRegex.test(
      password
    );
  };

const userschema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [
        true,
        "Name is required",
      ],
      trim: true,
      minlength: [
        3,
        "Name must be at least 3 characters",
      ],
      maxlength: [
        50,
        "Name cannot exceed 50 characters",
      ],
    },

    email: {
      type: String,
      required: [
        true,
        "Email is required",
      ],
      unique: true,
      lowercase: true,
      trim: true,

      validate: {
        validator: function (value) {
            return validateEmail(value);
          },

        message:
          "Please enter a valid email address",
      },
    },

    password: {
      type: String,
      required: [
        true,
        "Password is required",
      ],
      minlength: [8, "Password must be at least 8 characters long"],
    },
   // for codeforces handle
   cfhandle: {
    type: String,
    required: [
      true,
      "Codeforces handle is required",
    ]
   },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    streak: {
      type: Number,
      default: 0,
    },

    longestStreak: {
      type: Number,
      default: 0,
    },

    weakTopics: {
      type: [String],
      default: [],
    },
   lastSolvedDate: {
    type: Date,
  },
    refreshToken: {
      type: String,
      default: null,
    },
  },
  
  {
    timestamps: true,
  }
);


// before saving password we need to hash it 

// middleware in our login request
userschema.pre("save", async function (){
    // next means after saving what will happen

    if(!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10)
    
})

userschema.methods.comparePassword = async function (password){
return await bcrypt.compare(password, this.password)
}
export const User = mongoose.model("User", userschema)