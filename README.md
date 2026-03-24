
## 1GitHub README (Frontend Submission Version)

```markdown
# Digital Heroes Golf – Frontend Submission

This repository contains the **frontend of the Golf Charity Subscription Platform**, developed as part of the **Digital Heroes Full-Stack Trainee Selection Process**.

> **Note:** This submission contains the **frontend only**. Backend integration (database, authentication, draw system) will be implemented in the next phase.


## Features Implemented

### User-Facing
- Homepage with **Hero Section**, **Features**, **CTA** buttons  
- About page describing platform & mission  
- Fully responsive design (mobile-first, Tailwind CSS)  
- Smooth animations & hover effects for interactive UI

###  Dashboard (Simulated)
- User Dashboard with:
  - Score entry (last 5 scores)  
  - Charity selection  
  - Subscription status display  
- Admin Dashboard with:
  - User table & mock subscription management  
  - Monthly draw simulation  
  - Winner verification (mock approve/reject)  
  - Charity management

###  UI/UX
- Modern, clean, emotion-driven interface (not traditional golf clichés)  
- Consistent hover effects, shadows, and transitions  
- Sticky navbar and responsive layout  


## Folder Structure

```

frontend/
├── index.php
├── about.php
├── dashboard.php
├── admin-dashboard.php
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── dashboard.js
│   │   └── admin.js
│   └── images/
└── components/
├── header.php
├── footer.php
├── navbar.php
└── card.php

````


## **Instructions to Run Locally**

1. Clone the repository:
```bash
git clone <your-repo-url>
````

2. Open the `frontend/` folder in **Live Server** (VSCode) or a local PHP server.

3. The **homepage** is at `index.php`.

   * Navigate to **User Dashboard**: `dashboard.php`
   * Navigate to **Admin Dashboard**: `admin-dashboard.php`

> All interactive features are currently **simulated with JavaScript mock data**.


## Next Steps (Backend Integration)

* Connect to a database (MySQL / Supabase)
* Implement user authentication & subscription management
* Persist scores, draw results, and charity contributions
* Connect admin dashboard to live data


**Developed By:** Resham Yadav
**Date:** March 2026


