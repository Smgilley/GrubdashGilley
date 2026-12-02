const path = require("path");

// Use the existing dishes data
const dishes = require(path.resolve("src/data/dishes-data"));
// Use this function to assign ID's when necessary
const nextId = require("../utils/nextId");

function bodyGrubDash(space) {
  return (req, res, next) => {
    const { data = {} } = req.body;
    if (data[space]) return next();
    next({ status: 400, message: `Dish must include a ${space}` });
  };
}

function priceIsRight(req, res, next) {
  const { data: { price } = {} } = req.body;
  if (Number.isInteger(price) && price > 0) return next();
  next({
    status: 400,
    message: "Dish must have a price that is an integer greater than 0",
  });
}

function dishSpace(req, res, next) {
  const { dishId } = req.params;
  const foundDish = dishes.find((dish) => dish.id === dishId);
  if (foundDish) {
    res.locals.dish = foundDish;
    return next();
  }
  next({ status: 404, message: `Dish does not exist: ${dishId}` });
}

function idMatchesRoute(req, res, next) {
  const { dishId } = req.params;
  const { data: { id } = {} } = req.body;
  if (!id || id === dishId) return next();
  next({
    status: 400,
    message: `Dish id does not match route id. Dish: ${id}, Route: ${dishId}`,
  });
}

// Handlers
function list(req, res) {
  res.json({ data: dishes });
}

function create(req, res) {
  const { data: { name, description, price, image_url } = {} } = req.body;
  const newDish = {
    id: nextId(),
    name,
    description,
    price,
    image_url,
  };
  dishes.push(newDish);
  res.status(201).json({ data: newDish });
}

function read(req, res) {
  res.json({ data: res.locals.dish });
}

function update(req, res) {
  const dish = res.locals.dish;
  const { data: { name, description, price, image_url } = {} } = req.body;

  dish.name = name;
  dish.description = description;
  dish.price = price;
  dish.image_url = image_url;

  res.json({ data: dish });
}

module.exports = {
  list,
  create: [
    bodyGrubDash("name"),
    bodyGrubDash("description"),
    bodyGrubDash("image_url"),
    priceIsRight,
    create,
  ],
  read: [dishSpace, read],
  update: [
    dishSpace,
    bodyGrubDash("name"),
    bodyGrubDash("description"),
    bodyGrubDash("image_url"),
    priceIsRight,
    idMatchesRoute,
    update,
  ],
};
