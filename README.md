# BOYFRIEND AESTHETIC UPGRADE – ASSIGNMENT 0608 (BG-0608)

A lightweight, static, responsive academic-style assignment portal issued by **The Birthday Department**.

## Project Structure

```text
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── catalogue.js       # Edit deadline, metadata, watches, and backpacks here
│   └── app.js             # Renders metadata and reusable product cards
├── assets/
│   └── images/
│       ├── watches/       # Put local watch images here
│       └── backpacks/     # Put local backpack images here
└── README.md
```

## How to Customise

### 1. Update Assignment Metadata / Submission Deadline
Open `js/catalogue.js` and edit `window.ASSIGNMENT_DATA.meta`:

```js
meta: {
  assignmentTitle: "Boyfriend Aesthetic Upgrade",
  assignmentNumber: "BG-0608",
  issuedBy: "Yash Shah",
  assignedTo: "Yash Shah's  Jaivi Shah also refered as 'Jayu','Gotu','Babu' and much more",
  submissionDeadline: "29 Dec", // Change to your exact date
  assignmentStatus: "Pending Submission"
}
```

### 2. Add or Remove Reference Products
1. Save your product photos in `assets/images/watches/` or `assets/images/backpacks/`.
2. Open `js/catalogue.js` and edit the `watches` or `backpacks` array:

```js
{
  id: "REF-W04",
  name: "Your Watch Name",
  price: "Approx. $150",
  image: "assets/images/watches/your-watch.jpg",
  link: "https://example.com/product" // Optional: leave "" to omit the link
}
```

## Deployment

This is a zero-build static site (`HTML`, `CSS`, `JavaScript`):

- **Local preview**: Open `index.html` directly in any browser, or run any static server.
- **GitHub Pages**: Push to a GitHub repository, go to **Settings → Pages**, and deploy from the `main` branch root (`/`).
- **Vercel**: Import the repository (or run `vercel`) with no build command and output directory `.`.
"# Birthday-assignment" 
