const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')

const userSchema = new mongoose.Schema({
    // Opaque, random, non-guessable ID used in every admin URL and API path instead of the email.
    // Existing accounts get one from scripts/backfillPublicIds.js (or lazily, see utils/privacy.js).
    publicId: {
        type: String,
        default: () => crypto.randomUUID(),
        index: { unique: true, sparse: true }
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        // Sign-in, register and the admin's email -> studentId lookup all filter by email.
        // Not unique yet: the live data still has duplicate accounts for a few emails.
        index: true
    },
    password: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    role: {
        type: String,
        // 'demo': read-only admin screens that only ever show fictional students (for schools/funders).
        enum: ['user', 'admin', 'demo'],
        default: 'user'
    },
    tokens: [
        {
            token: {
                type: String,
                required: true,
            }
        }
    ]
});

// we are hashing the password
userSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 12);
    }
    next();
})  

// we are tracking the login record
userSchema.methods.updateLoginHistory = async function () {
    try {
        this.loginHistory.push({ loginTimestamp: Date.now() });
        await this.save();
    } catch (error) {
        console.log(error);
    }
}


// we are generating token
userSchema.methods.generateAuthToken = async function () {
    try {
        let token = jwt.sign({ _id: this._id }, process.env.SECRET_KEY);
        this.tokens = this.tokens.concat({ token: token });
        await this.save()
        return token;
    } catch (error) {
        console.log(error);
    }
}

const User = mongoose.model('USER', userSchema);

module.exports = User;
