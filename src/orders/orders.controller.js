const path = require("path");

// Use the existing order data
const orders = require(path.resolve("src/data/orders-data"));

// Use this function to assigh ID's when necessary
const nextId = require("../utils/nextId");

function bodyGrubText(property) {
  return (req, res, next) => {
    const { data = {} } = req.body;
    if (data[property]) return next();
    next({ status: 400, message: `Order must include a ${property}` });
  };
}

function dishesNoArray(req, res, next) {
  const { data: { dishes } = {} } = req.body;
  if (Array.isArray(dishes) && dishes.length > 0) return next();
  next({ status: 400, message: "Order must include at least one dish" });
}

function dishNumValid(req, res, next) {
  const { data: { dishes } = {} } = req.body;
  for (let index = 0; index < dishes.length; index++) {
    const quantity = dishes[index].quantity;
    if (!Number.isInteger(quantity) || quantity <= 0) {
      return next({
        status: 400,
        message: `Dish ${index} must have a quantity that is an integer greater than 0`,
      });
    }
  }
  next();
}

function orderExists(req, res, next) {
  const { orderId } = req.params;
  const foundOrder = orders.find((order) => order.id === orderId);
  if (foundOrder) {
    res.locals.order = foundOrder;
    return next();
  }
  next({ status: 404, message: `Order does not exist: ${orderId}` });
}

function idMatchesRoute(req, res, next) {
  const { orderId } = req.params;
  const { data: { id } = {} } = req.body;
  if (!id || id === orderId) return next();
  next({
    status: 400,
    message: `Order id does not match route id. Order: ${id}, Route: ${orderId}`,
  });
}

function statusCorrect(req, res, next) {
  const { data: { status } = {} } = req.body;
  const validStatuses = ["pending", "preparing", "out-for-delivery", "delivered"];
  if (validStatuses.includes(status)) return next();
  next({
    status: 400,
    message:
      "Order must have a status of pending, preparing, out-for-delivery, delivered",
  });
}

function orderNotDelivered(req, res, next) {
  if (res.locals.order.status !== "delivered") return next();
  next({ status: 400, message: "A delivered order cannot be changed" });
}

function pendingOrder(req, res, next) {
  if (res.locals.order.status === "pending") return next();
  next({
    status: 400,
    message: "An order cannot be deleted unless it is pending",
  });
}

// Handlers
function list(req, res) {
  res.json({ data: orders });
}

function create(req, res) {
  const { data: { deliverTo, mobileNumber, status, dishes } = {} } = req.body;
  const newOrder = {
    id: nextId(),
    deliverTo,
    mobileNumber,
    status,
    dishes,
  };
  orders.push(newOrder);
  res.status(201).json({ data: newOrder });
}

function read(req, res) {
  res.json({ data: res.locals.order });
}

function update(req, res) {
  const order = res.locals.order;
  const { data: { deliverTo, mobileNumber, status, dishes } = {} } = req.body;

  order.deliverTo = deliverTo;
  order.mobileNumber = mobileNumber;
  order.status = status;
  order.dishes = dishes;

  res.json({ data: order });
}

function destroy(req, res) {
  const index = orders.findIndex((order) => order.id === res.locals.order.id);
  orders.splice(index, 1);
  res.sendStatus(204);
}

module.exports = {
  list,
  create: [
    bodyGrubText("deliverTo"),
    bodyGrubText("mobileNumber"),
    dishesNoArray,
    dishNumValid,
    create,
  ],
  read: [orderExists, read],
  update: [
    orderExists,
    bodyGrubText("deliverTo"),
    bodyGrubText("mobileNumber"),
    dishesNoArray,
    dishNumValid,
    idMatchesRoute,
    statusCorrect,
    orderNotDelivered,
    update,
  ],
  delete: [orderExists, pendingOrder, destroy],
};
// TODO: Implement the /orders handlers needed to make the tests pass
