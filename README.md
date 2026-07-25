# Memory Management Simulator (MFT & MVT)

## Project Overview

This project is a **Memory Management Simulator** developed using **React.js**, **Node.js**, and **Express.js**. It demonstrates two important memory allocation techniques used in Operating Systems:

* MFT (Multiprogramming with Fixed Partitions)
* MVT (Multiprogramming with Variable Partitions)

The simulator allows users to enter memory size and process sizes, then visualizes how memory is allocated according to each technique.

---

## Features

* MFT Memory Allocation Simulation
* MVT Memory Allocation Simulation
* Interactive User Interface
* Process Allocation Tableok
* Internal Fragmentation Calculation
* Remaining Memory Display
* React Frontend
* Node.js + Express Backend
* REST API Communication using Axios

---

## Technologies Used

### Frontend

* React.js
* CSS3
* Axios

### Backend

* Node.js
* Express.js
* CORS

---

## Project Structure

```
Memory-Management-Simulator
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── services
│   │   ├── App.js
│   │   └── index.js
│   │
│   ├── public
│   └── package.json
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── utils
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```
git clone <repository-url>
```

---

## Backend Setup

```
cd backend
npm install
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```
cd frontend
npm install
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

## API Endpoints

### MFT

```
POST /api/mft
```

### MVT

```
POST /api/mvt
```

---

## Input Example

Memory:

```
500
```

Processes:

```
120,80,150,90
```

---

## Output

The simulator displays:

* Process Name
* Process Size
* Allocation Status
* Allocated Partition
* Internal Fragmentation
* Remaining Memory

---

## Learning Objectives

* Understand Fixed Partition Allocation
* Understand Variable Partition Allocation
* Compare Memory Utilization
* Analyze Internal Fragmentation
* Practice Client-Server Architecture

---

## Author

**Ahtisham Daud Satti**

Software Engineering Student
