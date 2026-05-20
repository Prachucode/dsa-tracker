// user: {
//         type:
//           mongoose.Schema.Types
//             .ObjectId,

//         ref: "User",

//         required: true,
//       },
//     } 

import mongoose from "mongoose";

const revisionschema = new mongoose.Schema(
    {
     user: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "User",

        required: true,
      },
      completed: {
        type: Boolean,
        required: true
      },
      isdue: {
        type: Boolean,
        required: true
      }
    }, 
    {
      timestamps: true,
    }
)

export const revision =
  mongoose.model(
    "revision",
    revisionschema
  );
