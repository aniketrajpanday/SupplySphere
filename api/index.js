const express = require("express");
const cors = require("cors");
const crypto = require("crypto");

const app = express();
app.use(cors());
app.use(express.json());

let suppliers = [
  {
    id: 1,
    name: "ABC Steel Industries",
    contact: "9876543210",
    status: "Active",
  },
  { id: 2, name: "Global Components", contact: "9876543211", status: "Active" },
  {
    id: 3,
    name: "Prime Raw Materials",
    contact: "9876543212",
    status: "Active",
  },
];

let items = [
  {
    id: 1,
    name: "Steel Sheet",
    sku: "RAW-001",
    stock: 500,
    unit: "kg",
    price: 80,
  },
  {
    id: 2,
    name: "Copper Wire",
    sku: "RAW-002",
    stock: 300,
    unit: "kg",
    price: 450,
  },
  {
    id: 3,
    name: "Plastic Resin",
    sku: "RAW-003",
    stock: 800,
    unit: "kg",
    price: 120,
  },
];

let purchaseOrders = [];
let receipts = [];
let workOrders = [];
let inspections = [];
let dispatches = [];
let ledger = [];

app.get("/", (req, res) => {
  res.send("SupplySphere API Running Successfully!");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", service: "SupplySphere API" });
});

// Dashboard
app.get("/api/dashboard", (req, res) => {
  res.json({
    suppliers: suppliers.length,
    inventoryItems: items.length,
    totalStock: items.reduce((sum, x) => sum + x.stock, 0),
    purchaseOrders: purchaseOrders.length,
    workOrders: workOrders.length,
    inspections: inspections.length,
    dispatches: dispatches.length,
  });
});

// Suppliers
app.get("/api/suppliers", (req, res) => res.json(suppliers));

app.post("/api/suppliers", (req, res) => {
  const { name, contact } = req.body;
  if (!name?.trim() || !contact?.trim()) {
    return res
      .status(400)
      .json({ message: "Supplier name and contact required" });
  }

  const supplier = {
    id: Date.now(),
    name: name.trim(),
    contact: contact.trim(),
    status: "Active",
  };

  suppliers.push(supplier);
  res.status(201).json(supplier);
});

// Inventory
app.get("/api/inventory", (req, res) => res.json(items));

app.post("/api/inventory", (req, res) => {
  const { name, sku, stock, unit, price } = req.body;

  if (
    !name?.trim() ||
    !sku?.trim() ||
    !Number.isFinite(stock) ||
    stock < 0 ||
    !unit?.trim() ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    return res.status(400).json({ message: "Valid item details required" });
  }

  if (items.some((x) => x.sku === sku.trim())) {
    return res.status(409).json({ message: "SKU already exists" });
  }

  const item = {
    id: Date.now(),
    name: name.trim(),
    sku: sku.trim(),
    stock,
    unit: unit.trim(),
    price,
  };

  items.push(item);
  res.status(201).json(item);
});

// Purchase Orders
app.get("/api/purchase-orders", (req, res) => res.json(purchaseOrders));

app.post("/api/purchase-orders", (req, res) => {
  const { supplierId, itemId, quantity } = req.body;
  const supplier = suppliers.find((x) => x.id === Number(supplierId));
  const item = items.find((x) => x.id === Number(itemId));

  if (!supplier || !item || !Number.isInteger(quantity) || quantity <= 0) {
    return res
      .status(400)
      .json({ message: "Valid supplier, item and quantity required" });
  }

  const order = {
    id: Date.now(),
    supplier: supplier.name,
    item: item.name,
    itemId: item.id,
    quantity,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };

  purchaseOrders.push(order);
  res.status(201).json(order);
});

// Goods Receipt
app.post("/api/receipts", (req, res) => {
  const { orderId, quantity } = req.body;
  const order = purchaseOrders.find((x) => x.id === Number(orderId));

  if (
    !order ||
    !Number.isInteger(quantity) ||
    quantity <= 0 ||
    quantity > order.quantity
  ) {
    return res
      .status(400)
      .json({ message: "Invalid purchase order or receipt quantity" });
  }

  const item = items.find((x) => x.id === order.itemId);
  if (!item)
    return res.status(404).json({ message: "Inventory item not found" });

  item.stock += quantity;

  const receipt = {
    id: Date.now(),
    orderId: order.id,
    item: item.name,
    quantity,
    receivedAt: new Date().toISOString(),
  };

  order.status = "Received";
  receipts.push(receipt);
  ledger.push({
    id: crypto.randomUUID(),
    itemId: item.id,
    type: "IN",
    quantity,
    reference: receipt.id,
    createdAt: new Date().toISOString(),
  });

  res.status(201).json(receipt);
});

app.get("/api/receipts", (req, res) => res.json(receipts));
app.get("/api/ledger", (req, res) => res.json(ledger));

// Work Orders
app.get("/api/work-orders", (req, res) => res.json(workOrders));

app.post("/api/work-orders", (req, res) => {
  const { product, itemId, quantity, materialPerUnit } = req.body;
  const item = items.find((x) => x.id === Number(itemId));

  if (
    !product?.trim() ||
    !item ||
    !Number.isInteger(quantity) ||
    quantity <= 0 ||
    !Number.isFinite(materialPerUnit) ||
    materialPerUnit <= 0
  ) {
    return res
      .status(400)
      .json({ message: "Valid production details required" });
  }

  const required = quantity * materialPerUnit;

  if (item.stock < required) {
    return res.status(409).json({ message: "Insufficient raw material stock" });
  }

  item.stock -= required;

  const order = {
    id: Date.now(),
    product: product.trim(),
    material: item.name,
    itemId: item.id,
    quantity,
    materialUsed: required,
    status: "In Production",
    createdAt: new Date().toISOString(),
  };

  workOrders.push(order);
  ledger.push({
    id: crypto.randomUUID(),
    itemId: item.id,
    type: "OUT",
    quantity: required,
    reference: order.id,
    createdAt: new Date().toISOString(),
  });

  res.status(201).json(order);
});

// Quality Inspection
app.get("/api/quality", (req, res) => res.json(inspections));

app.post("/api/quality", (req, res) => {
  const { workOrderId, result, remarks } = req.body;
  const order = workOrders.find((x) => x.id === Number(workOrderId));

  if (!order || !["Passed", "Failed", "On Hold"].includes(result)) {
    return res
      .status(400)
      .json({ message: "Valid work order and inspection result required" });
  }

  const inspection = {
    id: Date.now(),
    workOrderId: order.id,
    product: order.product,
    result,
    remarks: remarks || "",
    inspectedAt: new Date().toISOString(),
  };

  inspections.push(inspection);
  order.status = result === "Passed" ? "Quality Approved" : "Quality Hold";

  res.status(201).json(inspection);
});

// Dispatch
app.get("/api/dispatch", (req, res) => res.json(dispatches));

app.post("/api/dispatch", (req, res) => {
  const { workOrderId, quantity } = req.body;
  const order = workOrders.find((x) => x.id === Number(workOrderId));

  if (
    !order ||
    !Number.isInteger(quantity) ||
    quantity <= 0 ||
    quantity > order.quantity ||
    order.status !== "Quality Approved"
  ) {
    return res.status(400).json({
      message:
        "Dispatch requires a quality-approved work order and valid quantity",
    });
  }

  const dispatch = {
    id: Date.now(),
    workOrderId: order.id,
    product: order.product,
    quantity,
    status: "Dispatched",
    dispatchedAt: new Date().toISOString(),
  };

  dispatches.push(dispatch);
  order.status = "Dispatched";
  res.status(201).json(dispatch);
});

app.listen(5000, () => {
  console.log("SupplySphere API running on port 5000");
});
