const Product = require('../models/product')
const home = (req, res) => {
    res.render('home.ejs')
}
const index = (req, res) => {
    res.render('product/index.ejs')
}
function showSignUpForm(req, res) {
    res.render('auth/sign-up.ejs')
}
const showNewForm = (req, res) => {
    res.render('products/new.ejs')
}
const create = async (req, res) => {
   
    const newProduct = await Product.create(req.body)
    console.log(newProduct)
    res.redirect('/products')
}

module.exports = {
    home,
    index
}
    