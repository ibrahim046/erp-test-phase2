import { Material } from "../enums/material.js";
import { items, vendors } from "../data/phase2Data.js";


let purchaseLines = [];
let nextId = 1;

export function createPurchaseLine({ partNumber, vendorCode, quantity }) {
    const qty = Number(quantity);

    if (!partNumber || !vendorCode || !Number.isFinite(qty) || qty <= 0) {
        throw new Error("partNumber, vendorCode, and a positive quantity are required.");
    }

    const item = items.find(i => i.partNumber === partNumber);
    if (!item) {
        throw new Error("Invalid partNumber.");
    }

    const vendor = vendors.find(v => v.vendorCode === vendorCode);
    if (!vendor) {
        throw new Error("Invalid vendorCode.");
    }

    // Business logic 
    if (item.material === Material.METAL && vendor.province !== "QC") {
        const err = new Error("Metal items can only be purchased from Quebec vendors.");
        err.status = 400;
        throw err;
    }

    const line = {
        id: nextId++,
        partNumber,
        vendorCode,
        quantity: qty
    };

    purchaseLines.push(line);
    return line;
}

export function getPurchaseLines() {
    return purchaseLines;
}
