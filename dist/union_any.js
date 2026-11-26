"use strict";
// In TypeScript, union types allow a value to be one of several specified types while keeping strict type safety, whereas the any type completely disables type checking.
Object.defineProperty(exports, "__esModule", { value: true });
let subs = '1M';
let apiRequestStatus = 'pending';
apiRequestStatus = 'success';
// apiRequestStatus = 'done'   Not valid. Only choose from those which modes are given 
let airlineSeat = 'aisle';
airlineSeat = 'aisle';
const orders = ['12', '20', '28', '42'];
let currentOrders;
for (let order of orders) {
    if (order === '28') {
        currentOrders = order;
        break;
    }
}
console.log(currentOrders);
//# sourceMappingURL=union_any.js.map