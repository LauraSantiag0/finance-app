const asyncHandler = require("express-async-handler");
const usersList = require( "../model/userdata.js")

exports.user_list = asyncHandler(async (req, res, next) => {
    res.render ("users", {
        title: "Users Page",
    user_list: usersList ,
    })
});