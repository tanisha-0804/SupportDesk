import mongoose from "mongoose";

const teamMemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    role: {
      type: String,
      required: true,
      enum: ["Admin", "Manager", "Agent"],
      default: "Agent",
    },

    department: {
      type: String,
      default: "Support",
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

    tickets: {
  type: Number,
  default: 0,
},

resolved: {
  type: Number,
  default: 0,
},

    avatar: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);
const TeamMember = mongoose.model("TeamMember", teamMemberSchema);

export default TeamMember;
