
const { default: mongoose } = require("mongoose");

const project_schema = new mongoose.Schema(
    {
        label: {
            type: String,
            required: true,
            trim: true,
            minlength: 1,
            maxlength: 150,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        category: {
            type: String,
            required: true,
            trim: true,
        },
        type: {
            type: String,
            default: '',
            trim: true,
        },
        // rich-text HTML from the admin's editor, sanitized before render
        description: {
            type: String,
            default: '',
            trim: true,
        },
        // short card copy shown on the portfolio's project cards; the full
        // case study stays in `description`
        problem: { type: String, default: '', trim: true, maxlength: 300 },
        solution: { type: String, default: '', trim: true, maxlength: 300 },
        contribution: { type: String, default: '', trim: true, maxlength: 300 },
        // label for the liveDemo link, e.g. "Published on npm"
        evidence: { type: String, default: '', trim: true, maxlength: 80 },
        technologies: {
            type: [String],
            default: [],
        },
        liveDemo: {
            type: String,
            default: '',
            trim: true,
        },
        image: {
            type: String,
            default: '',
            trim: true,
        },
        seoTitle: {
            type: String,
            default: '',
            trim: true,
            maxlength: 200,
        },
        seoDescription: {
            type: String,
            default: '',
            trim: true,
            maxlength: 500,
        },
        tags: {
            type: [String],
            default: [],
        },
        user_id: {
            type: String,
            required: true,
        },
    },
    { timestamps: true }
);

const Project = mongoose.model("Project", project_schema);

module.exports = Project;
