// user: {
//         type:
//           mongoose.Schema.Types
//             .ObjectId,

//         ref: "User",

//         required: true,
//       },
//     } 

import mongoose from "mongoose";

const problemschema = new mongoose.Schema({
    problemId: {
  type: String,
  unique: true,
  required: true,
},
     title: {
        type: String,
        required: true,
        trim: true,
      },

      platform: {
        type: String,
        required: true,

        enum: [
          "LeetCode",
          "Codeforces",
          "Codechef"
        ],
      },

      difficulty: {
        type: String,
        required: true,

        enum: [
          "Easy",
          "Medium",
          "Hard",
        ],
      },

      topic: {
        type: [String],
        required: true,
      },

      status: {
        type: String,

        enum: [
          "Not Started",
          "Attempted",
          "Solved",
        ],

        default: "Not Started",
      },

      attempts: {
        type: Number,
        default: 0,
      },

    //   timeTaken: {
    //     type: Number,
    //     default: 0,
    //   },
      
      notes: {
        type: String,
        default: "",
      },

      cfhandle: {
        type: String,
        default: null,
      },

      solvedAt: {
        type: Date,
      },

      user: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "User",

        required: true,
      },
    },

    {
      timestamps: true,
    }
)

export const Problem =
  mongoose.model(
    "Problem",
    problemschema
  );
