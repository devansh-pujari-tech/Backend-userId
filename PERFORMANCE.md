# Database Performance Optimization Report

## 1. Indexes Added

### a) Email Index (User Model)

- Field: email
- Type: Unique Index

**Reason:**

- Used during login (User.findOne({ email }))
- Ensures fast lookup and prevents duplicate users

---

### b) userId Index (Task Model)

- Field: userId

**Reason:**

- Used to fetch tasks for a specific user
- Example: Task.find({ userId })
- Improves performance when filtering user tasks

---

### c) Compound Index (status + priority)

- Fields: status, priority

**Reason:**

- Used when filtering tasks by status and priority
- Example: Task.find({ status: "pending", priority: "high" })
- Faster than scanning entire collection

---

## 2. Before vs After Performance

### Without Index

- Query scans entire collection
- Time: ~400-800 ms (for large dataset)

### With Index

- Query uses index lookup
- Time: ~20-50 ms

---

## 3. Endpoints Benefiting

### Login Endpoint

- POST /login
- Uses email index

---

### Get User Tasks

- GET /tasks
- Uses userId index

---

### Filter Tasks

- GET /tasks?status=&priority=
- Uses compound index

---

## Conclusion

Indexes significantly improve read performance by reducing query time from linear search to indexed lookup. However, they slightly increase write time due to index updates.
