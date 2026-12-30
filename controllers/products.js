const Product = require('../models/product')
const home = (req, res) => {
    res.render('home.ejs')
}
const index = (req, res) => {
    res.render('products/index.ejs')
}
function showSignUpForm(req, res) {
    res.render('auth/sign-up.ejs')
}
const showNewForm = (req, res) => {
    res.render('products/new.ejs')
}
const create = async (req, res) => {
    if (req.body.image === '') {
        delete req.body.image
    }
    req.body.owner = req.session.user._id
    const newProduct = await Product.create(req.body)
    console.log(newProduct)
    res.redirect('/products')
}
const show = async (req, res) => {
    console.log(req.params.productId)

    const foundProduct = await Product.findById(req.params.listingId)
       res.render('products/show.ejs', {
        product: foundProduct,
    })
}
module.exports = {
    home,
    index,
    showSignUpForm,
    showNewForm,
    create,
    show
}
    