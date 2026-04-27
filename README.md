# 1. Team Manager

Single Page Application (SPA) for creating, managing, and joining teams.
Built as part of the JavaScript Applications course, with focus on modular architecture, routing, and working with remote data.

## 2. Description

**Team Manager** is a client-side web application where users can:

* Create their own teams
* Browse existing teams
* Request to join teams
* Manage team memberships
* Approve or decline join requests (team owners)

The app demonstrates a complete flow of **authentication, CRUD operations, and role-based UI behavior**.

## 3. Tech Stack

* JavaScript (ES6+)
* page.js (routing)
* lit-html (templating)
* REST API (local server)
* HTML & CSS

## 4. Application Structure

```
src/
  api/        → communication with backend
  views/      → UI pages (Home, Login, Register, etc.)
  lib/        → external libraries
  utils/      → helper functions
  app.js      → application setup & routing
```

## 5. Authentication

Users can:

* Register (email, username, password)
* Login
* Logout

Navigation changes dynamically depending on authentication state.

---

## 6. Features

### - Home Page
* Guests see a call-to-action to register
* Logged users can browse teams

### - Browse Teams
* Displays all teams
* Shows number of members per team
* Logged users can create teams

### - Create Team
* Only available for authenticated users

 After creating a team:

* A membership request is created
* The owner is automatically approved as a member

### - Edit Team
* Available only for the team owner
* Pre-filled form with validation

### - Team Details
Different UI depending on user role:

* **Guest** → can only view members
* **Owner** → can edit team, approve/reject requests, remove members
* **Non-member** → can join team
* **Pending user** → can cancel request
* **Member** → can leave team

### - My Teams
* Displays all teams where the user is a member
* Uses joined data from memberships and teams

## 7. Membership Logic
Each membership has a status:

* `pending` → waiting for approval
* `member` → approved user

### Actions:

* Join team → POST request
* Approve request → PUT request
* Leave / remove → DELETE request

## 8. API Endpoints

### Teams

* GET `/data/teams`
* POST `/data/teams`
* PUT `/data/teams/:id`
* GET `/data/teams/:id`

### Members

* GET `/data/members`
* POST `/data/members`
* PUT `/data/members/:id`
* DELETE `/data/members/:id`

### Users

* POST `/users/register`
* POST `/users/login`
* GET `/users/logout`

## 9. Key Implementation Details
* Dynamic UI based on user role and state
* Manual aggregation of members count per team
* Chained requests (team creation + membership handling)
* Query encoding with `encodeURIComponent`
* Modular and reusable code structure

## 10. Getting Started

### - install dependencies
npm install

### - start the REST service
node server.js

### - run the application
npm start

## 11. Screenshots
### - guest view
  * home view
  <p>
    <img src="https://github.com/user-attachments/assets/0339ab12-dfd6-4a99-b2fa-2745f01dddc9" width="48%" />
  </p>
  
  * browse teams view
  <p>
    <img src="https://github.com/user-attachments/assets/81b9ae62-56fc-424b-be7c-fcfb52f2cb1b" width="48%" />
  </p>
  
  * details view
    <p>
      <img width="48%" alt="image" src="https://github.com/user-attachments/assets/d5225a5f-28d7-4dea-83cb-a97cc9554273" />
    </p>

  * login and register view
<p>
  <img src="https://github.com/user-attachments/assets/20eafff0-7df8-44f4-b788-31ed03142d46" width="48%" />
  <img src="https://github.com/user-attachments/assets/fcddfec0-a245-4e71-bb49-fb26c1511460" width="48%" />
</p>

### - user view
  * home view
    <p>
      <img width="48%" alt="image" src="https://github.com/user-attachments/assets/cc49d385-7e8e-49cc-aee1-6a5712237f1c" />
    </p>

  * my teams view
     <p>
      <img width="48%" alt="image" src="https://github.com/user-attachments/assets/b822f0de-fdf3-4ccd-a0ac-77f2da19aa5d" />
    </p>

  * create view
    <p>
      <img width="48%" alt="image" src="https://github.com/user-attachments/assets/41569533-aeb1-4e19-a77c-ec7ca2308aaf" />
    </p>

  * my team details view
    <p>
      <img width="48%" alt="image" src="https://github.com/user-attachments/assets/40872f90-fda1-444b-9b09-36220fc1ec95" />
    </p>







