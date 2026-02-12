import express from 'express';
/**
 * 
 * @param {*} app - express app
 */
const configViewEngine = (app) => {
    // set thư mục chứa file view
    app.use(express.static('./src/public'))
    app.set("view engine", "ejs");
    app.set("view", "./src/views");
}

export default configViewEngine 